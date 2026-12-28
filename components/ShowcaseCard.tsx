"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { useNeonAudio } from "@/app/hooks/useNeonAudio";
import BeforeAfterSlider from "@/components/BeforeAfterSlider";

interface ShowcaseCardProps {
  index: string;
  title: string;
  category: string;
  summary: string;
  stack: string[];
  metric?: string;
  imageSrc?: string;
  compareBefore?: string;
  compareAfter?: string;
  beforeLabel?: string;
  afterLabel?: string;
  href?: string;
  linkLabel?: string;
  priority?: boolean;
  eager?: boolean;
}

export default function ShowcaseCard({
  index,
  title,
  category,
  summary,
  stack,
  metric,
  imageSrc,
  compareBefore,
  compareAfter,
  beforeLabel = "Before",
  afterLabel = "After",
  href,
  linkLabel = "Open Project",
  priority = false,
  eager = false,
}: ShowcaseCardProps) {
  const { playHover, playClick } = useNeonAudio();
  const isCompare = Boolean(compareBefore && compareAfter);

  const inner = (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      className="relative flex flex-col group cursor-pointer shrink-0 w-[82vw] md:w-[28rem] transition-transform duration-300 ease-out hover:-translate-y-2.5"
      onMouseEnter={playHover}
      onClick={() => {
        if (href) playClick();
      }}
    >
      <div className="flex justify-between items-end mb-3 border-b-2 border-black/10 pb-2 transition-colors duration-300 group-hover:border-black">
        <span className="text-[10px] font-black tracking-[0.2em] uppercase text-black/40 group-hover:text-black">
          {category}
        </span>
        <span className="font-mono text-[10px] text-black/50 tracking-widest">
          {index}
        </span>
      </div>

      {/* Visual Preview Frame (Before/After Slider, Screenshot, or Fallback Card) */}
      <div className="relative w-full aspect-video bg-zinc-950 rounded-lg overflow-hidden border border-zinc-200 group-hover:border-black/30 group-hover:shadow-2xl transition-all duration-300 flex flex-col justify-between">
        {isCompare && compareBefore && compareAfter ? (
          <BeforeAfterSlider
            beforeSrc={compareBefore}
            afterSrc={compareAfter}
            beforeLabel={beforeLabel}
            afterLabel={afterLabel}
            alt={title}
          />
        ) : imageSrc ? (
          <>
            <Image
              src={imageSrc}
              alt={`${title} screenshot`}
              fill
              sizes="(max-width: 768px) 82vw, 28rem"
              fetchPriority={priority ? "high" : "low"}
              loading={priority || eager ? "eager" : "lazy"}
              className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.04]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/15 opacity-90 md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
            {metric && (
              <span className="relative z-10 self-start m-3 px-2 py-0.5 bg-black/75 backdrop-blur-sm border border-white/15 text-[9px] font-mono uppercase tracking-[0.15em] text-zinc-100">
                {metric}
              </span>
            )}
            <div className="relative z-10 p-3 opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-300 flex flex-wrap gap-1.5 mt-auto">
              {stack.map((tech) => (
                <span
                  key={tech}
                  className="px-2 py-0.5 bg-black/75 border border-white/15 text-[9px] font-mono uppercase tracking-widest text-zinc-100"
                >
                  {tech}
                </span>
              ))}
            </div>
          </>
        ) : (
          <div className="relative w-full h-full flex flex-col justify-between p-6 text-white">
            <div
              className="absolute inset-0 opacity-20 pointer-events-none"
              style={{
                backgroundImage:
                  "linear-gradient(#444 1px, transparent 1px), linear-gradient(90deg, #444 1px, transparent 1px)",
                backgroundSize: "24px 24px",
              }}
            />

            <div className="relative z-10 flex items-center justify-between font-mono text-[10px] text-zinc-400">
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-zinc-700 group-hover:bg-white transition-colors" />
                <span className="w-2 h-2 rounded-full bg-zinc-800" />
                <span className="w-2 h-2 rounded-full bg-zinc-800" />
              </div>
              {metric && (
                <span className="uppercase tracking-[0.15em] text-zinc-300">
                  {metric}
                </span>
              )}
            </div>

            <p className="relative z-10 text-xs sm:text-sm text-zinc-300 leading-relaxed font-sans">
              {summary}
            </p>

            <div className="relative z-10 flex flex-wrap gap-1.5">
              {stack.map((tech) => (
                <span
                  key={tech}
                  className="px-2 py-0.5 bg-white/10 border border-white/10 text-[9px] font-mono uppercase tracking-widest text-zinc-200"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        )}

        {href && !isCompare && (
          <span className="absolute top-3 right-3 z-20 px-2.5 py-1 bg-white text-black font-mono text-[9px] font-bold uppercase tracking-widest pointer-events-none opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-200">
            {linkLabel} ↗
          </span>
        )}
      </div>

      <div className="mt-4 flex items-center justify-between">
        <h3 className="text-xl font-black uppercase tracking-tighter text-black">
          {title}
        </h3>

        {href && (
          isCompare ? (
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              onClick={playClick}
              aria-label={`Open ${title}`}
              className="text-black/30 hover:text-black transition-colors duration-300 p-1"
            >
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                />
              </svg>
            </a>
          ) : (
            <span
              aria-hidden="true"
              className="text-black/25 group-hover:text-black transition-colors duration-300 p-1"
            >
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                />
              </svg>
            </span>
          )
        )}
      </div>

      <div className="absolute -bottom-10 left-0 w-full h-2 bg-zinc-200 group-hover:bg-black transition-colors duration-300">
        <div className="h-full w-1/4 bg-black/10 group-hover:bg-white/25 transition-colors duration-300" />
      </div>
    </motion.div>
  );

  if (href && !isCompare) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className="shrink-0">
        {inner}
      </a>
    );
  }

  return inner;
}
