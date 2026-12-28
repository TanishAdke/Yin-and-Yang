"use client";

import React from "react";

interface BackgroundEffectsProps {
  intensity?: "low" | "normal" | "high";
  showLines?: boolean;
}

export default function BackgroundEffects({
  intensity = "normal",
  showLines = false,
}: BackgroundEffectsProps) {
  const isHigh = intensity === "high";
  const orbAlpha = isHigh ? 0.14 : intensity === "low" ? 0.06 : 0.09;
  const lineOpacity = isHigh ? "opacity-25" : "opacity-15";

  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 overflow-hidden pointer-events-none z-0"
      style={{ contain: "layout style paint" }}
    >
      {/* Lightweight compositor-only edge lines (no CPU SVG x2/y2 layout thrashing) */}
      {showLines && (
        <div className={`absolute inset-0 ${lineOpacity}`}>
          {/* Top edge */}
          <div
            className="ambient-line-v absolute top-0 left-[20%] w-[1.5px] h-[15vh] bg-zinc-500/70 rounded-full origin-top"
            style={{ "--dur": "8s" } as React.CSSProperties}
          />
          <div
            className="ambient-line-v absolute top-0 left-[22%] w-[1.5px] h-[8vh] bg-zinc-500/60 rounded-full origin-top"
            style={{ "--dur": "10s" } as React.CSSProperties}
          />

          {/* Bottom edge */}
          <div
            className="ambient-line-v absolute bottom-0 left-[80%] w-[1.5px] h-[18vh] bg-zinc-500/70 rounded-full origin-bottom"
            style={{ "--dur": "9s" } as React.CSSProperties}
          />
          <div
            className="ambient-line-v absolute bottom-0 left-[78%] w-[1.5px] h-[10vh] bg-zinc-500/60 rounded-full origin-bottom"
            style={{ "--dur": "11s" } as React.CSSProperties}
          />

          {/* Left edge */}
          <div
            className="ambient-line-h absolute top-[40%] left-0 h-[1.5px] w-[10vw] bg-zinc-500/70 rounded-full origin-left"
            style={{ "--dur": "12s" } as React.CSSProperties}
          />
          <div
            className="ambient-line-h absolute top-[42%] left-0 h-[1.5px] w-[5vw] bg-zinc-500/60 rounded-full origin-left"
            style={{ "--dur": "7s" } as React.CSSProperties}
          />

          {/* Right edge */}
          <div
            className="ambient-line-h absolute top-[60%] right-0 h-[1.5px] w-[14vw] bg-zinc-500/70 rounded-full origin-right"
            style={{ "--dur": "10s" } as React.CSSProperties}
          />
          <div
            className="ambient-line-h absolute top-[62%] right-0 h-[1.5px] w-[8vw] bg-zinc-500/60 rounded-full origin-right"
            style={{ "--dur": "13s" } as React.CSSProperties}
          />
        </div>
      )}

      {/* Radial-gradient ambient orbs (replaces expensive blur-[120px/150px] + mix-blend-difference) */}
      <div
        className="ambient-orb-1 absolute top-[4%] left-[4%] w-[46vw] h-[46vw] rounded-full"
        style={{
          background: `radial-gradient(circle, rgba(161, 161, 170, ${orbAlpha}) 0%, rgba(161, 161, 170, 0) 68%)`,
        }}
      />

      <div
        className="ambient-orb-2 absolute bottom-[2%] right-[2%] w-[52vw] h-[52vw] rounded-full"
        style={{
          background: `radial-gradient(circle, rgba(161, 161, 170, ${(orbAlpha * 0.75).toFixed(3)}) 0%, rgba(161, 161, 170, 0) 70%)`,
        }}
      />

      {/* Slow drifting geometric shapes (GPU transform only) */}
      <div
        className={`ambient-drift-cw absolute top-1/2 left-1/3 w-96 h-96 border rounded-3xl ${
          isHigh ? "border-zinc-500/25" : "border-zinc-500/15"
        }`}
      />

      <div
        className={`ambient-drift-ccw absolute bottom-1/4 right-1/3 w-64 h-64 border rounded-full ${
          isHigh ? "border-zinc-500/20" : "border-zinc-500/10"
        }`}
      />
    </div>
  );
}
