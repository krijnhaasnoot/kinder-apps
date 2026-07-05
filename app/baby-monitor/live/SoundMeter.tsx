"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./page.module.css";

/**
 * A calm five-bar sound level meter driven by the Web Audio API, so you can
 * "see" the room at a glance. Manages its own AudioContext and cleans it up
 * when the stream changes or the component unmounts. It only taps the stream
 * for analysis — the <video> element still plays the actual audio.
 *
 * `resumeKey` lets the parent nudge the AudioContext back to life from within a
 * user gesture (browsers keep contexts created without a gesture suspended).
 */
export function SoundMeter({
  stream,
  light = false,
  resumeKey = 0,
}: {
  stream: MediaStream | null;
  light?: boolean;
  resumeKey?: number;
}) {
  const [level, setLevel] = useState(0);
  const rafRef = useRef<number | null>(null);
  const ctxRef = useRef<AudioContext | null>(null);

  useEffect(() => {
    if (!stream || stream.getAudioTracks().length === 0) {
      setLevel(0);
      return;
    }

    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext })
        .webkitAudioContext;
    let ctx: AudioContext;
    try {
      ctx = new AudioCtx();
    } catch {
      return;
    }
    ctxRef.current = ctx;
    void ctx.resume();

    const source = ctx.createMediaStreamSource(stream);
    const analyser = ctx.createAnalyser();
    analyser.fftSize = 512;
    source.connect(analyser);
    const data = new Uint8Array(analyser.frequencyBinCount);

    let alive = true;
    let smooth = 0;
    const tick = () => {
      if (!alive) return;
      analyser.getByteTimeDomainData(data);
      let sum = 0;
      for (let i = 0; i < data.length; i++) {
        const v = (data[i] - 128) / 128;
        sum += v * v;
      }
      const rms = Math.sqrt(sum / data.length);
      // Smooth so the bars breathe rather than flicker.
      smooth = smooth * 0.75 + Math.min(1, rms * 3.4) * 0.25;
      setLevel(smooth);
      rafRef.current = requestAnimationFrame(tick);
    };
    tick();

    return () => {
      alive = false;
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      try {
        source.disconnect();
      } catch {
        /* ignore */
      }
      ctxRef.current = null;
      void ctx.close();
    };
  }, [stream]);

  // Resume from a user gesture (e.g. the "tap to turn on sound" button).
  useEffect(() => {
    if (resumeKey > 0) void ctxRef.current?.resume();
  }, [resumeKey]);

  const bars = 5;
  return (
    <div
      className={`${styles.meter} ${light ? styles.meterLight : ""}`}
      aria-hidden="true"
    >
      {Array.from({ length: bars }).map((_, i) => {
        const on = level > (i + 0.35) / bars;
        return (
          <span
            key={i}
            className={`${styles.meterBar} ${on ? styles.meterOn : ""}`}
            style={{ height: `${7 + i * 4}px` }}
          />
        );
      })}
    </div>
  );
}
