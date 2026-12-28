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
    index: "01 / 06",
    title: "Hybrid RAG Studio",
    category: "Solo · AI & FastAPI",
    metric: "BM25 + LSA + RRF",
    imageSrc: "/showcase/hybrid-rag-studio.png",
    summary:
      "Zero-Docker Hybrid RAG engine with EN + RU/Cyrillic BM25 tokenization, LSA dense search, RRF fusion, reranking, citation audit, and eval suite.",
    stack: ["Python", "FastAPI", "BM25 + RRF", "Docker"],
    href: "https://github.com/TanishAdke/hybrid-rag-studio",
    linkLabel: "GitHub",
  },
  {
    id: 2,
    index: "02 / 06",
    title: "Victus Thermal UI",
    category: "Solo · Drag to Compare",
    metric: "99°C → ~81°C",
    compareBefore: "/showcase/victus-before.jpg",
    compareAfter: "/showcase/victus-after.jpg",
    beforeLabel: "Stock · 99°C · 33 FPS",
    afterLabel: "Rust · 81°C · 60 FPS",
    summary:
      "Real-time AMD SmartShift telemetry and thermostat desktop UI built with egui over direct ADLX/RyzenAdj FFI and Windows CPPC fallback.",
    stack: ["Rust", "egui", "Win32 FFI", "AMD ADLX"],
    href: "https://github.com/TanishAdke/victus-thermal-rs",
    linkLabel: "GitHub",
  },
  {
    id: 3,
    index: "03 / 06",
    title: "B2B Client Portal",
    category: "Live Demo · RU/EN",
    metric: "PDF 1.4 + Vitest",
    imageSrc: "/showcase/b2b-client-portal.png",
    summary:
      "Interactive buyer portal tracking order processing status in real time with a client-side PDF 1.4 invoice generator and responsive dashboard UI.",
    stack: ["React 19", "TypeScript", "Vite", "Tailwind CSS"],
    href: "https://tanishadke.github.io/b2b-client-portal/",
    linkLabel: "Live Demo",
  },
  {
    id: 4,
    index: "04 / 06",
    title: "Cinematic 3D LUT Generator",
    category: "Solo · Desktop / ML",
    metric: "CIELAB K-Means",
    imageSrc: "/showcase/lut-generator.png",
    summary:
      "Extracts dominant palettes from reference images using K-Means clustering in CIELAB space and exports .cube 3D LUTs with live preview.",
    stack: ["Python", "OpenCV", "scikit-learn", "CustomTkinter"],
    href: "https://github.com/TanishAdke/LUT-Generator",
    linkLabel: "GitHub",
  },
  {
    id: 5,
    index: "05 / 06",
    title: "Yin & Yang Portfolio",
    category: "Live Demo · Solo",
    metric: "Framer + Web Audio",
    imageSrc: "/showcase/yin-and-yang.png",
    summary:
      "Competition-winning dual-state portfolio built around the Yin & Yang philosophy with choreographed Framer Motion transitions and synthesized audio.",
    stack: ["Next.js", "TypeScript", "Framer Motion", "Tailwind CSS"],
    href: "https://zenith-ta.vercel.app/",
    linkLabel: "Live Site",
  },
  {
    id: 6,
    index: "06 / 06",
    title: "Daksha Web Platform",
    category: "Internship · Oct–Dec 2026",
    metric: "~200 ms Faster",
    summary:
      "Maintained client and server components for Daksha Dies and Moulds, optimized API gateway and auth/login screens (~200 ms faster loads), and added internal RAG search.",
    stack: ["Next.js", "TSX", "Tailwind CSS", "RAG"],
  },
];

export default function ShowcasePage() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const [isExiting, setIsExiting] = useState(false);
  const { playClick } = useNeonAudio();

  useEffect(() => {
    router.prefetch("/fullstack");
  }, [router]);

  useEffect(() => {
    const container = scrollRef.current;
    if (!container) return;

    let targetScroll = container.scrollLeft;
    let currentScroll = container.scrollLeft;
    let animationFrameId: number | null = null;
    let lastTime = 0;

    // Frame-rate-independent exponential glide (consistent on 60/120/144Hz displays)
    const smoothScroll = (now: number) => {
      if (lastTime === 0) lastTime = now;
      const dt = Math.min(now - lastTime, 50);
      lastTime = now;

      const factor = 1 - Math.pow(1 - 0.075, dt / 16.667);
      currentScroll += (targetScroll - currentScroll) * factor;
      container.scrollLeft = currentScroll;

      if (Math.abs(targetScroll - currentScroll) > 0.4) {
        animationFrameId = requestAnimationFrame(smoothScroll);
      } else {
        container.scrollLeft = targetScroll;
        currentScroll = targetScroll;
        lastTime = 0;
        animationFrameId = null;
      }
    };

    const handleWheel = (e: WheelEvent) => {
      e.preventDefault();
      targetScroll += e.deltaY * 1.45;
      const maxScroll = container.scrollWidth - container.clientWidth;
      targetScroll = Math.max(0, Math.min(targetScroll, maxScroll));
      if (animationFrameId === null) {
        lastTime = 0;
        animationFrameId = requestAnimationFrame(smoothScroll);
      }
    };

    container.addEventListener("wheel", handleWheel, { passive: false });
    return () => {
      container.removeEventListener("wheel", handleWheel);
      if (animationFrameId !== null) cancelAnimationFrame(animationFrameId);
    };
  }, []);

  const handleReturn = React.useCallback(() => {
    if (isExiting) return;
    playClick();
    setIsExiting(true);
    setTimeout(() => router.push("/fullstack"), 650);
  }, [isExiting, playClick, router]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") handleReturn();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [handleReturn]);

  return (
    <main className="relative h-screen w-full bg-white text-black overflow-hidden font-sans">
      <BackgroundEffects intensity="low" showLines={true} />

      <div className="fixed top-0 left-0 w-full h-[12vh] bg-black z-40 pointer-events-none" />
      <div className="fixed bottom-0 left-0 w-full h-[12vh] bg-black z-40 pointer-events-none" />

      <AnimatePresence>
        {isExiting && (
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.62, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-[100] bg-black origin-left pointer-events-none"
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
          animate={{ opacity: 0.65 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="flex items-center gap-3 mt-1 text-white"
        >
          <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-[10px] font-black tracking-[0.35em] uppercase">
            UI // Showcase
          </span>
          <span className="hidden sm:inline font-mono text-[9px] tracking-[0.2em] uppercase text-white/50">
            · Scroll / Esc
          </span>
          <span className="sm:hidden font-mono text-[9px] tracking-[0.2em] uppercase text-white/50">
            · Swipe →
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
        className="relative z-20 w-full h-full flex items-center overflow-x-auto no-scrollbar touch-pan-x snap-x snap-mandatory md:snap-none"
      >
        <div className="absolute top-1/2 left-0 w-[500vw] h-[1px] bg-black/10 -translate-y-1/2 pointer-events-none" />

        <div className="flex flex-row items-center h-full gap-10 sm:gap-16 md:gap-24 w-max">
          <div className="w-[8vw] md:w-[32vw] shrink-0" />

          {SHOWCASE_ITEMS.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{
                duration: 0.72,
                delay: 0.15 + idx * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="shrink-0 snap-center md:snap-align-none"
            >
              <ShowcaseCard {...item} priority={idx === 0} eager={idx < 2} />
            </motion.div>
          ))}

          <div className="shrink-0 w-40 flex flex-col items-center justify-center opacity-40">
            <div className="h-16 w-[1px] bg-black mb-4" />
            <span className="text-[9px] font-black tracking-[0.4em] uppercase whitespace-nowrap">
              End of Showcase
            </span>
          </div>

          <div className="w-[10vw] md:w-[32vw] shrink-0" />
        </div>
      </div>
    </main>
  );
}
