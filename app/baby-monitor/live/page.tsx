"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import QRCode from "qrcode";
import {
  Eye,
  Video,
  ArrowLeft,
  Volume2,
  Copy,
  Check,
  Share2,
  Maximize2,
  Minimize2,
  ShieldCheck,
} from "lucide-react";
import {
  MonitorSession,
  randomRoomCode,
  type Role,
  type SessionStatus,
} from "./session";
import { SoundMeter } from "./SoundMeter";
import styles from "./page.module.css";

type View = "choose" | Role;
type UIStatus = "idle" | SessionStatus;

interface WakeLockSentinelLike {
  release: () => Promise<void>;
}
interface WakeLockNavigator {
  wakeLock?: { request: (type: "screen") => Promise<WakeLockSentinelLike> };
}

export default function LiveMonitorPage() {
  const [view, setView] = useState<View>("choose");
  const [active, setActive] = useState(false);
  const [status, setStatus] = useState<UIStatus>("idle");
  const [roomInput, setRoomInput] = useState("");
  const [roomCode, setRoomCode] = useState("");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [localStream, setLocalStream] = useState<MediaStream | null>(null);
  const [remoteStream, setRemoteStream] = useState<MediaStream | null>(null);
  const [needsTap, setNeedsTap] = useState(false);
  const [qrDataUrl, setQrDataUrl] = useState("");
  const [copied, setCopied] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [soundResumeKey, setSoundResumeKey] = useState(0);
  const [wakeUnsupported, setWakeUnsupported] = useState(false);

  const sessionRef = useRef<MonitorSession | null>(null);
  const localVideoRef = useRef<HTMLVideoElement | null>(null);
  const remoteVideoRef = useRef<HTMLVideoElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);

  // ---- Session lifecycle ----
  const startSession = useCallback((role: Role, room: string) => {
    sessionRef.current?.stop(); // never leave a prior session polling/holding the camera
    setErrorMsg(null);
    setNeedsTap(false);
    setActive(true);
    setStatus("connecting");
    const session = new MonitorSession(role, room, {
      onStatus: (s) => setStatus(s),
      onLocalStream: (s) => setLocalStream(s),
      onRemoteStream: (s) => setRemoteStream(s),
      onError: (m) => {
        // Baby camera/mic denial — drop back to the setup screen where the
        // message and a retry button are visible.
        setErrorMsg(m);
        setActive(false);
      },
      onLog: (m) => console.log("[monitor]", m),
    });
    sessionRef.current = session;
    void session.start();
  }, []);

  const stop = useCallback(() => {
    sessionRef.current?.stop();
    sessionRef.current = null;
    setActive(false);
    setStatus("idle");
    setRoomCode("");
    setLocalStream(null);
    setRemoteStream(null);
    setNeedsTap(false);
    setQrDataUrl("");
    setErrorMsg(null);
    if (document.fullscreenElement) void document.exitFullscreen().catch(() => {});
  }, []);

  // Deep link: /baby-monitor/live?watch=123456 jumps straight into watching.
  // Owns its own session (start + paired cleanup) so it survives React's dev
  // double-invoke and always ends up connected.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const code = (params.get("watch") || "").replace(/\D/g, "").slice(0, 6);
    if (code.length !== 6) return;
    setView("parent");
    setRoomInput(code);
    setRoomCode(code);
    setActive(true);
    setStatus("connecting");
    const session = new MonitorSession("parent", code, {
      onStatus: (s) => setStatus(s),
      onLocalStream: (s) => setLocalStream(s),
      onRemoteStream: (s) => setRemoteStream(s),
      onError: (m) => setErrorMsg(m),
      onLog: (m) => console.log("[monitor]", m),
    });
    sessionRef.current = session;
    void session.start();
    return () => session.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Stop any manually-started session if the user leaves the page.
  useEffect(() => () => sessionRef.current?.stop(), []);

  // Attach streams to their video elements.
  useEffect(() => {
    if (localVideoRef.current && localStream) {
      localVideoRef.current.srcObject = localStream;
    }
  }, [localStream, active]);

  useEffect(() => {
    const el = remoteVideoRef.current;
    if (el && remoteStream) {
      el.srcObject = remoteStream;
      el.play().catch((e: unknown) => {
        // Only an autoplay block needs the "tap to enable sound" affordance.
        if (e instanceof DOMException && e.name === "NotAllowedError") {
          setNeedsTap(true);
        }
      });
    }
  }, [remoteStream, active]);

  // Keep the screen awake while monitoring.
  useEffect(() => {
    if (!active) return;
    const nav = navigator as unknown as WakeLockNavigator;
    if (!nav.wakeLock) {
      setWakeUnsupported(true);
      return;
    }
    let sentinel: WakeLockSentinelLike | null = null;
    let released = false;
    const acquire = async () => {
      try {
        const s = (await nav.wakeLock?.request("screen")) ?? null;
        // If the effect already cleaned up while the request was in flight,
        // release immediately so we never hold a stray lock.
        if (released) void s?.release();
        else sentinel = s;
      } catch {
        /* wake lock unavailable — the tab just may dim */
      }
    };
    void acquire();
    const onVisible = () => {
      if (document.visibilityState === "visible" && !released) void acquire();
    };
    document.addEventListener("visibilitychange", onVisible);
    return () => {
      released = true;
      document.removeEventListener("visibilitychange", onVisible);
      sentinel?.release().catch(() => {});
    };
  }, [active]);

  // Generate the pairing QR for the baby device.
  useEffect(() => {
    if (view === "baby" && active && roomCode) {
      const url = `${window.location.origin}/baby-monitor/live?watch=${roomCode}`;
      QRCode.toDataURL(url, {
        width: 320,
        margin: 1,
        color: { dark: "#0b1024", light: "#ffffff" },
      })
        .then(setQrDataUrl)
        .catch(() => setQrDataUrl(""));
    }
  }, [view, active, roomCode]);

  // Track fullscreen state.
  useEffect(() => {
    const onChange = () => setIsFullscreen(!!document.fullscreenElement);
    document.addEventListener("fullscreenchange", onChange);
    return () => document.removeEventListener("fullscreenchange", onChange);
  }, []);

  // ---- Actions ----
  const startWatching = () => {
    if (roomInput.length !== 6) return;
    setRoomCode(roomInput);
    startSession("parent", roomInput);
  };

  const startBroadcasting = () => {
    const code = randomRoomCode();
    setRoomCode(code);
    startSession("baby", code);
  };

  const enableSound = () => {
    setSoundResumeKey((k) => k + 1); // wake the sound meter's AudioContext too
    remoteVideoRef.current
      ?.play()
      .then(() => setNeedsTap(false))
      .catch(() => setNeedsTap(true));
  };

  const back = () => {
    stop();
    setView("choose");
    setRoomInput("");
  };

  const copyCode = async () => {
    try {
      await navigator.clipboard.writeText(roomCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      /* ignore */
    }
  };

  const shareLink = async () => {
    const url = `${window.location.origin}/baby-monitor/live?watch=${roomCode}`;
    const nav = navigator as Navigator & {
      share?: (data: ShareData) => Promise<void>;
    };
    if (nav.share) {
      try {
        await nav.share({
          title: "Kinder Baby Monitor",
          text: `Watch the baby — room code ${roomCode}`,
          url,
        });
      } catch {
        /* user cancelled */
      }
    } else {
      try {
        await navigator.clipboard.writeText(url);
        setCopied(true);
        setTimeout(() => setCopied(false), 1600);
      } catch {
        /* ignore */
      }
    }
  };

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      void stageRef.current?.requestFullscreen?.().catch(() => {});
    } else {
      void document.exitFullscreen().catch(() => {});
    }
  };

  // ---- Active session ----
  if (active) {
    return (
      <div className={styles.stage} ref={stageRef}>
        {view === "parent" ? (
          <div className={styles.remoteWrap}>
            <video
              ref={remoteVideoRef}
              className={styles.remoteVideo}
              autoPlay
              playsInline
            />

            {status !== "connected" && (
              <div className={styles.overlay}>
                <div className={styles.orbit}>
                  <span className={styles.moon} />
                  <span className={styles.star} style={{ top: "12%", left: "24%" }} />
                  <span className={styles.star} style={{ top: "68%", left: "72%" }} />
                  <span className={styles.spinner} />
                </div>
                <p className={styles.overlayText}>{parentStatusText(status)}</p>
                <p className={styles.overlayCode}>Room {spacedCode(roomCode)}</p>
                {status === "failed" && (
                  <button className={styles.ghostBtn} onClick={back}>
                    Try a different code
                  </button>
                )}
              </div>
            )}

            {status === "connected" && (
              <div className={styles.topGradient}>
                <span className={`${styles.statusPill} ${styles.pillLive}`}>
                  <span className={styles.dot} />
                  Live
                </span>
                <SoundMeter stream={remoteStream} resumeKey={soundResumeKey} />
              </div>
            )}

            {status === "connected" && wakeUnsupported && (
              <div className={styles.wakeHint}>
                Keep your screen on so the feed doesn&apos;t stop.
              </div>
            )}

            {needsTap && (
              <button className={styles.tapSound} onClick={enableSound}>
                <Volume2 aria-hidden="true" /> Tap to turn on sound
              </button>
            )}
          </div>
        ) : (
          <div className={styles.babyStage}>
            <div className={styles.babyPreviewWrap}>
              <video
                ref={localVideoRef}
                className={styles.localVideo}
                autoPlay
                playsInline
                muted
              />
              <div className={styles.previewBadge}>
                <SoundMeter stream={localStream} light />
                <span>This device is the camera</span>
              </div>
            </div>

            <div className={styles.pairCard}>
              <p className={styles.pairLabel}>Baby&apos;s room code</p>
              <div className={styles.codeRow}>
                <span className={styles.bigCode}>{spacedCode(roomCode)}</span>
                <button
                  className={styles.iconBtn}
                  onClick={copyCode}
                  aria-label="Copy code"
                >
                  {copied ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
                </button>
              </div>
              {qrDataUrl && (
                <div className={styles.qrWrap}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img className={styles.qr} src={qrDataUrl} alt="Pairing QR code" />
                  <p className={styles.qrHint}>
                    Scan with a phone camera to watch, or enter the code on the
                    parent device.
                  </p>
                </div>
              )}
              <button className={styles.shareBtn} onClick={shareLink}>
                <Share2 aria-hidden="true" /> Share watch link
              </button>
            </div>
          </div>
        )}

        <div className={styles.controlBar}>
          <span
            role="status"
            aria-live="polite"
            className={`${styles.statusPill} ${
              status === "connected" ? styles.pillLive : ""
            }`}
          >
            <span className={styles.dot} />
            {view === "parent" ? parentStatusText(status) : babyStatusText(status)}
          </span>
          <div className={styles.controlActions}>
            {view === "parent" && status === "connected" && (
              <button
                className={styles.controlBtn}
                onClick={toggleFullscreen}
                aria-label="Toggle fullscreen"
              >
                {isFullscreen ? (
                  <Minimize2 aria-hidden="true" />
                ) : (
                  <Maximize2 aria-hidden="true" />
                )}
              </button>
            )}
            <button className={styles.stopBtn} onClick={stop}>
              Stop
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ---- Setup screens ----
  return (
    <div className={styles.page}>
      {view === "choose" && (
        <section className={styles.choose}>
          <div className={styles.hero}>
            <div className={styles.heroGlow} aria-hidden="true" />
            <Image
              src="/images/baby-monitor-icon.png"
              alt=""
              width={84}
              height={84}
              className={styles.heroIcon}
            />
          </div>
          <h1 className={styles.title}>Kinder Baby Monitor</h1>
          <p className={styles.subtitle}>
            A calm, private baby monitor right in your browser — watch a phone
            that&apos;s set up as the baby camera, or turn this device into the
            camera itself.
          </p>
          <div className={styles.cards}>
            <button className={styles.card} onClick={() => setView("parent")}>
              <span className={styles.cardIcon}>
                <Eye aria-hidden="true" />
              </span>
              <span className={styles.cardTitle}>Watch the baby</span>
              <span className={styles.cardText}>
                Enter the room code from the baby device and watch &amp; listen
                live from here.
              </span>
            </button>
            <button className={styles.card} onClick={() => setView("baby")}>
              <span className={styles.cardIcon}>
                <Video aria-hidden="true" />
              </span>
              <span className={styles.cardTitle}>Use as the camera</span>
              <span className={styles.cardText}>
                Turn this device&apos;s camera into the baby station and stream to
                the parent device.
              </span>
            </button>
          </div>
          <p className={styles.trust}>
            <ShieldCheck aria-hidden="true" />
            End-to-end encrypted, peer-to-peer. Works together with the Kinder
            Baby Monitor iPhone app.
          </p>
        </section>
      )}

      {view === "parent" && (
        <section className={styles.setup}>
          <button className={styles.backLink} onClick={back}>
            <ArrowLeft aria-hidden="true" /> Back
          </button>
          <h1 className={styles.title}>Watch your baby</h1>
          <p className={styles.subtitle}>
            Enter the 6-digit room code shown on the baby device — or scan its QR
            code with your phone camera.
          </p>
          <input
            className={styles.codeInput}
            inputMode="numeric"
            pattern="[0-9]*"
            maxLength={6}
            placeholder="000000"
            value={roomInput}
            onChange={(e) =>
              setRoomInput(e.target.value.replace(/\D/g, "").slice(0, 6))
            }
            onKeyDown={(e) => e.key === "Enter" && startWatching()}
            aria-label="Room code"
            autoFocus
          />
          <button
            className={styles.primaryBtn}
            disabled={roomInput.length !== 6}
            onClick={startWatching}
          >
            Watch live
          </button>
        </section>
      )}

      {view === "baby" && (
        <section className={styles.setup}>
          <button className={styles.backLink} onClick={back}>
            <ArrowLeft aria-hidden="true" /> Back
          </button>
          <h1 className={styles.title}>Use this device as the camera</h1>
          <p className={styles.subtitle}>
            We&apos;ll ask for camera and microphone access, then show a code and
            QR to connect the parent device. Keep this device plugged in and near
            your baby.
          </p>
          {errorMsg && <p className={styles.error}>{errorMsg}</p>}
          <button className={styles.primaryBtn} onClick={startBroadcasting}>
            Start camera
          </button>
        </section>
      )}
    </div>
  );
}

function parentStatusText(status: UIStatus): string {
  switch (status) {
    case "connecting":
      return "Connecting…";
    case "waiting":
      return "Waiting for the baby device…";
    case "connected":
      return "Live";
    case "reconnecting":
      return "Connection lost — reconnecting…";
    case "failed":
      return "Couldn't connect — check the code.";
    default:
      return "Ready";
  }
}

function babyStatusText(status: UIStatus): string {
  switch (status) {
    case "connecting":
      return "Starting camera…";
    case "waiting":
      return "Waiting for parent…";
    case "connected":
      return "Parent connected — live";
    case "reconnecting":
      return "Connection lost — reconnecting…";
    case "failed":
      return "Something went wrong.";
    default:
      return "Ready";
  }
}

function spacedCode(code: string): string {
  return code.split("").join(" ");
}
