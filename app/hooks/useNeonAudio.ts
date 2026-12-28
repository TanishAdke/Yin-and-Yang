"use client";

import { useCallback } from "react";

let globalAudioCtx: AudioContext | null = null;
let lastHoverAt = 0;

function getAudioContext(allowResume: boolean): AudioContext | null {
  if (typeof window === "undefined") return null;

  if (!globalAudioCtx) {
    const AudioContextClass =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioContextClass) return null;
    globalAudioCtx = new AudioContextClass();
  }

  if (globalAudioCtx.state === "suspended" && allowResume) {
    globalAudioCtx.resume().catch(() => {});
  }

  return globalAudioCtx;
}

export function useNeonAudio() {
  const playHover = useCallback(() => {
    const nowMs = performance.now();
    // Throttle rapid hover sweeping across list items
    if (nowMs - lastHoverAt < 65) return;

    const ctx = getAudioContext(false);
    // Avoid spawning dead oscillators before user gesture unlocks audio
    if (!ctx || ctx.state !== "running") return;

    lastHoverAt = nowMs;

    const osc = ctx.createOscillator();
    const gainNode = ctx.createGain();
    const now = ctx.currentTime;

    osc.type = "sine";
    osc.frequency.setValueAtTime(250, now);
    osc.frequency.exponentialRampToValueAtTime(350, now + 0.25);

    gainNode.gain.setValueAtTime(0.0001, now);
    gainNode.gain.linearRampToValueAtTime(0.18, now + 0.08);
    gainNode.gain.exponentialRampToValueAtTime(0.0001, now + 0.35);

    osc.connect(gainNode);
    gainNode.connect(ctx.destination);

    osc.onended = () => {
      osc.disconnect();
      gainNode.disconnect();
    };

    osc.start(now);
    osc.stop(now + 0.38);
  }, []);

  const playClick = useCallback(() => {
    const ctx = getAudioContext(true);
    if (!ctx) return;

    const osc = ctx.createOscillator();
    const gainNode = ctx.createGain();
    const now = ctx.currentTime;

    osc.type = "triangle";
    osc.frequency.setValueAtTime(150, now);
    osc.frequency.exponentialRampToValueAtTime(40, now + 0.35);

    gainNode.gain.setValueAtTime(0.0001, now);
    gainNode.gain.linearRampToValueAtTime(0.85, now + 0.04);
    gainNode.gain.exponentialRampToValueAtTime(0.0001, now + 0.42);

    osc.connect(gainNode);
    gainNode.connect(ctx.destination);

    osc.onended = () => {
      osc.disconnect();
      gainNode.disconnect();
    };

    osc.start(now);
    osc.stop(now + 0.45);
  }, []);

  return { playHover, playClick };
}
