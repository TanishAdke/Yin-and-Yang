"use client";

import React, { useState } from "react";
import Image from "next/image";

interface BeforeAfterSliderProps {
  beforeSrc: string;
  afterSrc: string;
  beforeLabel: string;
  afterLabel: string;
  alt: string;
}

export default function BeforeAfterSlider({
  beforeSrc,
  afterSrc,
  beforeLabel,
  afterLabel,
  alt,
}: BeforeAfterSliderProps) {
  const [split, setSplit] = useState(50);

  return (
    <div
      className="relative w-full h-full select-none overflow-hidden bg-zinc-950"
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
      }}
    >
      {/* After (full background layer) */}
      <Image
        src={afterSrc}
        alt={`${alt} — after`}
        fill
        sizes="(max-width: 768px) 82vw, 28rem"
        className="object-cover object-right pointer-events-none"
      />

      {/* Before (clipped left layer) */}
      <div
        className="absolute inset-0 overflow-hidden pointer-events-none"
        style={{ clipPath: `inset(0 ${100 - split}% 0 0)` }}
      >
        <Image
          src={beforeSrc}
          alt={`${alt} — before`}
          fill
          sizes="(max-width: 768px) 82vw, 28rem"
          className="object-cover object-right pointer-events-none"
        />
      </div>

      {/* Divider line & handle */}
      <div
        className="absolute top-0 bottom-0 w-[2px] bg-white shadow-[0_0_12px_rgba(0,0,0,0.8)] pointer-events-none z-10"
        style={{ left: `${split}%` }}
      >
        <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-white text-black flex items-center justify-center shadow-lg font-mono text-[10px] font-black">
          ↔
        </div>
      </div>

      {/* Corner telemetry labels */}
      <span className="absolute top-2.5 left-2.5 z-10 px-2 py-0.5 bg-red-600/85 text-white font-mono text-[9px] uppercase tracking-widest pointer-events-none">
        {beforeLabel}
      </span>
      <span className="absolute bottom-2.5 right-2.5 z-10 px-2 py-0.5 bg-emerald-600/85 text-white font-mono text-[9px] uppercase tracking-widest pointer-events-none">
        {afterLabel}
      </span>

      {/* Accessible native range input overlay for smooth pointer, touch & keyboard dragging */}
      <input
        type="range"
        min={5}
        max={95}
        value={split}
        onChange={(e) => setSplit(Number(e.target.value))}
        onPointerDown={(e) => e.stopPropagation()}
        onWheel={(e) => e.stopPropagation()}
        aria-label={`Compare ${beforeLabel} and ${afterLabel}`}
        className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-20"
      />
    </div>
  );
}
