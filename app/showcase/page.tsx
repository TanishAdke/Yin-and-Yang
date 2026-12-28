"use client";

import React, { useRef, useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import ShowcaseCard from "@/components/ShowcaseCard";
import BackgroundEffects from "@/components/BackgroundEffects";
import YinYangButton from "@/components/YinYangButton";
import { useNeonAudio } from "@/app/hooks/useNeonAudio";

const SHOWCASE_ITEMS = [
  {
    id: 1,
    index: "01 / 05",
    title: "B2B Client Portal",
    category: "Live Demo · RU/EN",
    metric: "PDF 1.4 + Vitest",
    summary:
      "Interactive buyer portal tracking order processing status in real time with a client-side PDF 1.4 invoice generator and responsive dashboard UI.",
    stack: ["React 19", "TypeScript", "Vite", "Tailwind CSS"],
    href: "https://tanishadke.github.io/b2b-client-portal/",
    linkLabel: "Live Demo",
  },
  {
    id: 2,
    index: "02 / 05",
    title: "Yin & Yang Portfolio",
    category: "Live Demo · Solo",
    metric: "Framer + Web Audio",
    summary:
      "Competition-winning dual-state portfolio built around the Yin & Yang philosophy with choreographed Framer Motion transitions and synthesized hover/click audio.",
    stack: ["Next.js", "TypeScript", "Framer Motion", "Tailwind CSS"],
    href: "https://zenith-ta.vercel.app/",
    linkLabel: "Live Site",
  },
  {
    id: 3,
    index: "03 / 05",
    title: "Daksha Web Platform",
    category: "Internship · Oct–Dec 2026",
    metric: "~200 ms Faster",
    summary:
      "Maintained client and server components for Daksha Dies and Moulds, optimized API gateway and auth/login screens (~200 ms faster loads), and added internal RAG search.",
    stack: ["Next.js", "TSX", "Tailwind CSS", "RAG"],
  },
  {
    id: 4,
    index: "04 / 05",
    title: "Voice Stress Detection UI",
    category: "Team Project · Frontend",
    metric: "Audio Analytics",
    summary:
      "Full-stack web app scoring conversational stress from vocal frequency patterns. Owned frontend interface and contributed voice-separation research.",
    stack: ["Next.js", "TypeScript", "FastAPI", "librosa"],
    href: "https://github.com/TanishAdke/AI-Voice-Stress-Detection-System",
    linkLabel: "GitHub",
  },
  {
    id: 5,
    index: "05 / 05",
    title: "Victus Thermal UI",
    category: "Solo · Desktop / Rust",
    metric: "99°C → ~81°C",
    summary:
      "Real-time AMD SmartShift telemetry and thermostat desktop UI built with egui over direct ADLX/RyzenAdj FFI and Windows CPPC fallback.",
    stack: ["Rust", "egui", "Win32 FFI", "AMD ADLX"],
    href: "https://github.com/TanishAdke/victus-thermal-rs",
    linkLabel: "GitHub",
  },
];

export default function ShowcasePage() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const [isExiting, setIsExiting] = useState(false);
  const { playClick } = useNeonAudio();

  useEffect(() => {
    const container = scrollRef.current;
    if (!container) return;

    let targetScroll = container.scrollLeft;
    let animationFrameId: number;

    const smoothScroll = () => {
      container.scrollLeft += (targetScroll - container.scrollLeft) * 0.08;
      if (Math.abs(targetScroll - container.scrollLeft) > 0.5) {
        animationFrameId = requestAnimationFrame(smoothScroll);
      }
    };

    const handleWheel = (e: WheelEvent) => {
      e.preventDefault();
      targetScroll += e.deltaY * 1.5;
      const maxScroll = container.scrollWidth - container.clientWidth;
      targetScroll = Math.max(0, Math.min(targetScroll, maxScroll));
      cancelAnimationFrame(animationFrameId);
      animationFrameId = requestAnimationFrame(smoothScroll);
    };

    container.addEventListener("wheel", handleWheel, { passive: false });
    return () => {
      container.removeEventListener("wheel", handleWheel);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  const handleReturn = () => {
    playClick();
    setIsExiting(true);
    setTimeout(() => router.push("/fullstack"), 800);
  };

  return (
    <main className="relative h-screen w-full bg-white text-black overflow-hidden font-sans">
      <BackgroundEffects intensity="low" showLines={true} />

      <div className="fixed top-0 left-0 w-full h-[12vh] bg-black z-40 pointer-events-none" />
      <div className="fixed bottom-0 left-0 w-full h-[12vh] bg-black z-40 pointer-events-none" />

      <AnimatePresence>
        {isExiting && (
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: "100vw" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-[100] bg-black pointer-events-none"
          />
        )}
      </AnimatePresence>

      <div className="absolute top-0 left-0 w-full h-[12vh] px-8 md:px-12 flex flex-col justify-center z-50 pointer-events-none">
        <motion.h1
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="text-2xl md:text-3xl font-black uppercase tracking-tighter text-white"
        >
          Frontend &amp; Product
        </motion.h1>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.6 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="flex items-center gap-4 mt-1 text-white"
        >
          <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-[10px] font-black tracking-[0.4em] uppercase">
            UI // Showcase
          </span>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 0.5 }}
        whileHover={{ scale: 0.55 }}
        whileTap={{ scale: 0.45 }}
        transition={{ duration: 0.8, delay: 0.5 }}
        className="fixed top-[6vh] -translate-y-1/2 right-8 md:right-12 z-50 pointer-events-auto origin-center cursor-pointer"
      >
        <div className="bg-white rounded-full p-1.5 shadow-[0_0_15px_rgba(255,255,255,0.15)] transition-shadow hover:shadow-[0_0_20px_rgba(255,255,255,0.3)]">
          <YinYangButton onClick={handleReturn} text="" activePage="both" />
        </div>
      </motion.div>

      <div
        ref={scrollRef}
        className="relative z-20 w-full h-full flex items-center overflow-x-hidden"
        style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
      >
        <style
          dangerouslySetInnerHTML={{
            __html: `::-webkit-scrollbar { display: none; }`,
          }}
        />
        <div className="absolute top-1/2 left-0 w-[500vw] h-[1px] bg-black/10 -translate-y-1/2 pointer-events-none" />

        <div className="flex flex-row items-center h-full gap-16 md:gap-24 w-max">
          <div className="w-[30vw] md:w-[40vw] shrink-0" />

          {SHOWCASE_ITEMS.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{
                duration: 0.8,
                delay: 0.4 + idx * 0.1,
                ease: "easeOut",
              }}
              className="shrink-0"
            >
              <ShowcaseCard {...item} />
            </motion.div>
          ))}

          <div className="shrink-0 w-40 flex flex-col items-center justify-center opacity-40">
            <div className="h-16 w-[1px] bg-black mb-4" />
            <span className="text-[9px] font-black tracking-[0.4em] uppercase whitespace-nowrap">
              End of Showcase
            </span>
          </div>

          <div className="w-[30vw] md:w-[40vw] shrink-0" />
        </div>
      </div>
    </main>
  );
}
