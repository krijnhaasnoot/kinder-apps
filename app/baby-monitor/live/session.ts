// Web baby-monitor session — pure client-side WebRTC that speaks the exact same
// Supabase REST-polling signaling as the Kinder Baby Monitor iOS app, so a
// browser can pair with an iPhone (or another browser) in either role.
//
// Protocol (matches the app's SignalingManager):
//   - Signals are rows in the Supabase `room_signals` table:
//       { room, type, payload, created_at, sender }
//   - Each side INSERTs rows and POLLs `?room=eq.<room>&id=gt.<lastId>` every 1s,
//     skipping its own messages and rows older than a join cutoff.
//   - Types: "announce" {role, deviceId}, "offer" {sdp}, "answer" {sdp},
//     "candidate" {candidate, sdpMLineIndex, sdpMid}.
//   - Only the BABY ever creates an offer; the PARENT only answers — so there is
//     no glare, whichever combination of devices connects. Exactly one offer is
//     outstanding at a time (throttled), and a dropped connection is detected and
//     recovered via re-announce + ICE-restart.
//
// The Supabase anon key is public by design (it ships in the iOS app too); the
// database is protected by row-level security, not by hiding this key. It can be
// overridden with NEXT_PUBLIC_SUPABASE_* env vars if you prefer.

const SUPABASE_URL =
  process.env.NEXT_PUBLIC_SUPABASE_URL ||
  "https://ulpztjvjqvjocrrkjsoh.supabase.co";
const ANON_KEY =
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InVscHp0anZqcXZqb2Nycmtqc29oIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTc0MTMxNjksImV4cCI6MjA3Mjk4OTE2OX0.aGv3ivhtKoyYoBhSm0EpF6de5b9PIM19rZ-OmySZnc8";

const REST_URL = `${SUPABASE_URL}/rest/v1/room_signals`;
const REST_HEADERS: Record<string, string> = {
  apikey: ANON_KEY,
  Authorization: `Bearer ${ANON_KEY}`,
  "Content-Type": "application/json",
};

const FALLBACK_ICE: RTCIceServer[] = [
  { urls: ["stun:stun.l.google.com:19302", "stun:stun1.l.google.com:19302"] },
];

// Generous so client/server clock skew can't hide a peer's announce.
const CUTOFF_MS = 60_000;
// Refresh cadence for the baby's offer while waiting — slow enough not to churn
// Supabase, fast enough to recover and to stay inside a joining parent's cutoff.
const OFFER_THROTTLE_MS = 8000;
const CONNECT_TIMEOUT_MS = 30_000;

export type Role = "parent" | "baby";
export type SessionStatus =
  | "connecting"
  | "waiting"
  | "connected"
  | "reconnecting"
  | "failed"
  | "ended";

export interface SessionCallbacks {
  onStatus?: (status: SessionStatus, detail?: string) => void;
  onLocalStream?: (stream: MediaStream) => void;
  onRemoteStream?: (stream: MediaStream) => void;
  onError?: (message: string) => void;
  onLog?: (message: string) => void;
}

function uuid(): string {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }
  return "web-" + Math.random().toString(36).slice(2) + Date.now().toString(36);
}

/** Six-digit numeric code, matching the format the iOS app uses. */
export function randomRoomCode(): string {
  return String(Math.floor(100000 + Math.random() * 900000));
}

async function fetchIceServers(): Promise<RTCIceServer[]> {
  try {
    const res = await fetch(`${SUPABASE_URL}/functions/v1/get-ice-servers`, {
      method: "POST",
      headers: REST_HEADERS,
      body: "{}",
    });
    if (res.ok) {
      const data = await res.json();
      if (Array.isArray(data?.iceServers) && data.iceServers.length) {
        return data.iceServers as RTCIceServer[];
      }
    }
  } catch {
    /* fall through to STUN-only */
  }
  return FALLBACK_ICE;
}

export class MonitorSession {
  private pc: RTCPeerConnection | null = null;
  private readonly deviceId = uuid();
  private lastSeenId = 0;
  private cutoff = "";
  private pollTimer: ReturnType<typeof setInterval> | null = null;
  private announceTimer: ReturnType<typeof setInterval> | null = null;
  private proactiveOfferTimer: ReturnType<typeof setTimeout> | null = null;
  private connectTimer: ReturnType<typeof setTimeout> | null = null;
  private localStream: MediaStream | null = null;
  private readonly remoteStream = new MediaStream();
  private pendingCandidates: RTCIceCandidateInit[] = [];
  private remoteDescriptionSet = false;
  private stopped = false;
  private connected = false;
  private everConnected = false;
  private offering = false;
  private lastOfferAt = 0;
  /** The baby we've locked onto (parent side) — ignore other babies in the room. */
  private peerId: string | null = null;

  constructor(
    private readonly role: Role,
    private readonly room: string,
    private readonly cb: SessionCallbacks,
  ) {}

  async start(): Promise<void> {
    this.cutoff = new Date(Date.now() - CUTOFF_MS).toISOString();
    this.cb.onStatus?.("connecting");

    if (this.role === "baby") {
      try {
        this.localStream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: "user" },
          audio: true,
        });
      } catch {
        this.cb.onError?.(
          "Camera and microphone access are needed to use this device as the baby camera. Allow access and try again.",
        );
        this.cb.onStatus?.("failed");
        return;
      }
      if (this.stopped) {
        this.localStream.getTracks().forEach((t) => t.stop());
        return;
      }
      this.cb.onLocalStream?.(this.localStream);
    }

    const iceServers = await fetchIceServers();
    if (this.stopped) return;

    this.createPeerConnection(iceServers);

    this.cb.onStatus?.("waiting");
    await this.announce();
    this.startPolling();
    this.startAnnounceLoop();

    if (this.role === "baby") {
      this.proactiveOfferTimer = setTimeout(() => void this.makeOffer(), 1500);
    }

    // If nothing connects within the timeout, tell the user (the loops keep
    // trying underneath, so a late peer still self-heals into 'connected').
    this.connectTimer = setTimeout(() => {
      if (!this.connected && !this.stopped) this.cb.onStatus?.("failed");
    }, CONNECT_TIMEOUT_MS);
  }

  stop(): void {
    if (this.stopped) return;
    this.stopped = true;
    if (this.pollTimer) clearInterval(this.pollTimer);
    if (this.announceTimer) clearInterval(this.announceTimer);
    if (this.proactiveOfferTimer) clearTimeout(this.proactiveOfferTimer);
    if (this.connectTimer) clearTimeout(this.connectTimer);
    this.localStream?.getTracks().forEach((t) => t.stop());
    this.remoteStream.getTracks().forEach((t) => this.remoteStream.removeTrack(t));
    this.pc?.close();
    this.pc = null;
    this.cb.onStatus?.("ended");
  }

  // MARK: - Peer connection

  private createPeerConnection(iceServers: RTCIceServer[]): void {
    const pc = new RTCPeerConnection({ iceServers });
    this.pc = pc;

    pc.onicecandidate = (e) => {
      if (e.candidate) {
        void this.send("candidate", {
          candidate: e.candidate.candidate,
          sdpMLineIndex: e.candidate.sdpMLineIndex ?? 0,
          sdpMid: e.candidate.sdpMid ?? "",
        });
      }
    };

    pc.ontrack = (e) => {
      const incoming = e.streams[0] ? e.streams[0].getTracks() : [e.track];
      incoming.forEach((track) => {
        if (!this.remoteStream.getTracks().includes(track)) {
          this.remoteStream.addTrack(track);
        }
      });
      this.cb.onRemoteStream?.(this.remoteStream);
    };

    pc.onconnectionstatechange = () => {
      const state = pc.connectionState;
      this.log(`connection: ${state}`);
      if (state === "connected") {
        this.connected = true;
        this.everConnected = true;
        this.offering = false;
        if (this.connectTimer) {
          clearTimeout(this.connectTimer);
          this.connectTimer = null;
        }
        this.cb.onStatus?.("connected");
      } else if (
        state === "disconnected" ||
        state === "failed" ||
        state === "closed"
      ) {
        if (this.stopped) return;
        // Only meaningful once we'd actually connected — surface the loss and
        // let the announce/offer loop re-establish. Before the first connect,
        // these transitions are normal ICE churn while we keep retrying.
        if (this.everConnected && this.connected) {
          this.connected = false;
          this.remoteDescriptionSet = false;
          this.pendingCandidates = [];
          // Allow an immediate ICE-restart offer to re-establish the stream.
          this.offering = false;
          this.lastOfferAt = 0;
          this.cb.onStatus?.("reconnecting");
        }
      }
    };

    if (this.role === "baby" && this.localStream) {
      this.localStream
        .getTracks()
        .forEach((track) => pc.addTrack(track, this.localStream!));
    }
  }

  // MARK: - Signaling

  private startAnnounceLoop(): void {
    if (this.announceTimer) clearInterval(this.announceTimer);
    // Both roles re-announce until connected, so a peer that starts polling
    // later still discovers us; the baby also (re-)offers, throttled.
    this.announceTimer = setInterval(() => {
      if (this.stopped || this.connected) return;
      void this.announce();
      if (this.role === "baby") void this.makeOffer();
    }, 3000);
  }

  private async announce(): Promise<void> {
    await this.send("announce", { role: this.role, deviceId: this.deviceId });
  }

  /** Exactly one offer outstanding at a time, throttled, ICE-restarting when a
   *  previous offer is still unanswered. Only the baby offers. */
  private async makeOffer(): Promise<void> {
    const pc = this.pc;
    if (!pc || this.role !== "baby" || this.connected || this.stopped) return;
    if (this.offering) return;
    if (Date.now() - this.lastOfferAt < OFFER_THROTTLE_MS) return;
    if (pc.signalingState !== "stable" && pc.signalingState !== "have-local-offer") {
      return;
    }
    this.offering = true;
    try {
      const iceRestart = pc.signalingState === "have-local-offer";
      const offer = await pc.createOffer({ iceRestart });
      await pc.setLocalDescription(offer);
      this.lastOfferAt = Date.now();
      await this.send("offer", { sdp: offer.sdp });
      this.log(`sent offer${iceRestart ? " (ice restart)" : ""}`);
    } catch (e) {
      this.log(`offer failed: ${String(e)}`);
    } finally {
      this.offering = false;
    }
  }

  private async send(
    type: string,
    fields: Record<string, unknown>,
  ): Promise<void> {
    if (this.stopped) return;
    const payload = { type, ...fields };
    try {
      await fetch(REST_URL, {
        method: "POST",
        headers: { ...REST_HEADERS, Prefer: "return=minimal" },
        body: JSON.stringify({
          room: this.room,
          type,
          payload,
          created_at: new Date().toISOString(),
          sender: this.deviceId,
        }),
      });
    } catch (e) {
      this.log(`send ${type} failed: ${String(e)}`);
    }
  }

  private startPolling(): void {
    this.pollTimer = setInterval(() => void this.pollOnce(), 1000);
    void this.pollOnce();
  }

  private async pollOnce(): Promise<void> {
    if (this.stopped) return;
    const query =
      `room=eq.${encodeURIComponent(this.room)}` +
      `&id=gt.${this.lastSeenId}` +
      `&created_at=gte.${encodeURIComponent(this.cutoff)}` +
      `&order=id.asc`;
    let rows: Array<Record<string, unknown>>;
    try {
      const res = await fetch(`${REST_URL}?${query}`, { headers: REST_HEADERS });
      if (!res.ok) return;
      rows = await res.json();
    } catch {
      return;
    }
    for (const row of rows) {
      const id = Number(row.id);
      if (id > 0) this.lastSeenId = Math.max(this.lastSeenId, id);
      const sender = typeof row.sender === "string" ? row.sender : undefined;
      if (sender === this.deviceId) continue;
      const payload = decodePayload(row.payload);
      if (payload.deviceId === this.deviceId) continue;
      await this.handle(String(row.type), payload, sender);
    }
  }

  private async handle(
    type: string,
    payload: Record<string, unknown>,
    sender?: string,
  ): Promise<void> {
    const pc = this.pc;
    if (!pc) return;

    switch (type) {
      case "announce": {
        if (this.role === "baby" && payload.role === "parent" && !this.connected) {
          void this.makeOffer();
        }
        break;
      }
      case "offer": {
        if (this.role !== "parent" || typeof payload.sdp !== "string") return;
        // Ignore extra offers once we're streaming (renegotiation churn) and
        // pin to the first baby that offered so a code collision can't cross
        // two families' streams.
        if (this.connected) return;
        if (this.peerId && sender && sender !== this.peerId) return;
        if (sender) this.peerId = sender;
        await pc.setRemoteDescription({ type: "offer", sdp: payload.sdp });
        this.remoteDescriptionSet = true;
        await this.flushCandidates();
        const answer = await pc.createAnswer();
        await pc.setLocalDescription(answer);
        await this.send("answer", { sdp: answer.sdp });
        this.log("answered offer");
        break;
      }
      case "answer": {
        if (this.role !== "baby" || typeof payload.sdp !== "string") return;
        if (pc.signalingState === "have-local-offer") {
          await pc.setRemoteDescription({ type: "answer", sdp: payload.sdp });
          this.remoteDescriptionSet = true;
          await this.flushCandidates();
          this.log("applied answer");
        }
        break;
      }
      case "candidate": {
        if (typeof payload.candidate !== "string") return;
        const init: RTCIceCandidateInit = {
          candidate: payload.candidate,
          sdpMLineIndex:
            typeof payload.sdpMLineIndex === "number" ? payload.sdpMLineIndex : 0,
          sdpMid:
            typeof payload.sdpMid === "string" && payload.sdpMid.length
              ? payload.sdpMid
              : null,
        };
        if (!this.remoteDescriptionSet) {
          this.pendingCandidates.push(init);
        } else {
          await this.addCandidate(init);
        }
        break;
      }
    }
  }

  private async flushCandidates(): Promise<void> {
    const queued = this.pendingCandidates;
    this.pendingCandidates = [];
    for (const c of queued) await this.addCandidate(c);
  }

  private async addCandidate(init: RTCIceCandidateInit): Promise<void> {
    try {
      await this.pc?.addIceCandidate(init);
    } catch (e) {
      this.log(`addIceCandidate failed: ${String(e)}`);
    }
  }

  private log(message: string): void {
    this.cb.onLog?.(message);
  }
}

function decodePayload(raw: unknown): Record<string, unknown> {
  if (raw && typeof raw === "object") return raw as Record<string, unknown>;
  if (typeof raw === "string") {
    try {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === "object") {
        return parsed as Record<string, unknown>;
      }
    } catch {
      /* ignore */
    }
  }
  return {};
}
