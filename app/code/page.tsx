"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import CodeProject from "@/components/CodeProject";
import YinYangButton from "@/components/YinYangButton";
import MiniRagDemo from "@/components/MiniRagDemo";
import { useNeonAudio } from "@/app/hooks/useNeonAudio";

const CODE_PROJECTS = [
  {
    id: "hybrid-rag-studio",
    title: "Hybrid RAG Studio",
    role: "Solo",
    imageSrc: "/showcase/hybrid-rag-studio.png",
    description:
      "Zero-Docker, local-first Hybrid RAG engine with from-scratch Okapi BM25 (EN + RU/Cyrillic tokenization), local LSA dense search, RRF fusion, stage-2 reranking, citation audit, and eval harness.",
    problem: "Most RAG demos hide retrieval behind managed SDKs and require heavy Docker/API keys just to run.",
    approach: "Built Okapi BM25, word+char n-gram LSA, Reciprocal Rank Fusion, and a stage-2 reranker from scratch with optional OpenAI/Gemini synthesis.",
    result: "Recall@3 1.000 & MRR 1.000 on EN/RU corpora (0.89–1.45 ms local), optional Docker Compose, 7/7 pytest CI.",
    techStack: ["Python", "FastAPI", "BM25 + RRF", "LSA", "Docker", "pytest"],
    githubUrl: "https://github.com/TanishAdke/hybrid-rag-studio",
  },
  {
    id: "victus-thermal-rs",
    title: "Victus Thermal Controller (Rust)",
    role: "Solo",
    imageSrc: "/showcase/victus-thermal-rs.png",
    description:
      "Low-level thermal controller for HP Victus (AMD SmartShift) laptops built with direct ADLX/RyzenAdj FFI and a native powrprof CPPC boost fallback.",
    problem: "Heavy DX12 workloads thermal-throttled at 99°C hotspot and stuttered down to ~33 FPS.",
    approach: "Rewrote the C# prototype in Rust using egui and direct ADLX/RyzenAdj FFI with EAC-safe Windows CPPC fallback.",
    result: "Sustained gaming improved from 99°C / 33 FPS (30.30 ms) to ~81°C / 60 FPS (16.67 ms).",
    techStack: ["Rust", "egui", "Win32 FFI", "AMD ADLX", "RyzenAdj"],
    githubUrl: "https://github.com/TanishAdke/victus-thermal-rs",
  },
  {
    id: "b2b-client-portal",
    title: "B2B Client Portal",
    role: "Solo",
    imageSrc: "/showcase/b2b-client-portal.png",
    description:
      "Interactive RU/EN B2B buyer portal prototype tracking order processing status in real time with a client-side PDF 1.4 invoice generator and Vitest unit tests.",
    problem: "Buyers needed transparent order status tracking and instant invoice downloads without a backend.",
    approach: "Engineered a React 19 + TypeScript portal with live stage switching and zero-dependency client-side PDF 1.4 generation.",
    result: "Deployed live on GitHub Pages with bilingual RU/EN UI and automated Vitest coverage.",
    techStack: ["React 19", "TypeScript", "Vite", "Tailwind CSS", "Vitest"],
    githubUrl: "https://github.com/TanishAdke/b2b-client-portal",
    liveUrl: "https://tanishadke.github.io/b2b-client-portal/",
  },
  {
    id: "lut-generator",
    title: "Cinematic 3D LUT Generator",
    role: "Solo",
    imageSrc: "/showcase/lut-generator.png",
    description:
      "Desktop color-grading pipeline that extracts dominant palettes from reference images using K-Means clustering in CIELAB space and exports .cube 3D LUTs.",
    problem: "Matching film color grades manually across editing timelines takes tedious trial and error.",
    approach: "Applied cv2.kmeans in perceptual CIELAB space with luminance-based split toning and smoothstep interpolation.",
    result: "Generates industry-standard 33³ .cube 3D LUTs with live preview; packaged as a standalone Windows app.",
    techStack: ["Python", "OpenCV", "NumPy", "scikit-learn", "CustomTkinter"],
    githubUrl: "https://github.com/TanishAdke/LUT-Generator",
  },
  {
    id: "gesture-combat",
    title: "Gesture Combat Controller",
    role: "Solo",
    description:
      "Browser-based real-time MediaPipe hand-gesture controller that streams low-latency input events over WebSockets to a local Python server.",
    problem: "Wanted real-time touchless input control without proprietary hardware sensors.",
    approach: "Tracked hand landmarks in-browser via MediaPipe and streamed classified commands over WebSockets to Python.",
    result: "Zero-hardware, low-latency browser-to-desktop control pipeline.",
    techStack: ["JavaScript", "MediaPipe", "WebSockets", "Python"],
    githubUrl: "https://github.com/TanishAdke/Gesture-Combat-Controller",
  },
  {
    id: "enterprise-rag",
    title: "Enterprise AI Knowledge Assistant",
    role: "Team · IRJMETS",
    description:
      "Multi-tenant enterprise RAG knowledge assistant and peer-reviewed IRJMETS publication (Nov 2026).",
    problem: "Standard LLMs hallucinate on private company docs and lack per-tenant data isolation.",
    approach: "Owned PDF/DOCX/TXT ingestion, multi-strategy chunking, Qdrant vector DB with client_id filtering, and Docker Compose orchestration.",
    result: "Co-authored peer-reviewed paper in IRJMETS (Vol. 8, Issue 102, Nov 2026).",
    techStack: ["Python", "FastAPI", "LangChain", "Qdrant", "PostgreSQL", "Docker"],
    githubUrl: "https://github.com/TanishAdke/Enterprise-AI-Knowledge-Assistant",
    paperUrl: "https://www.irjmets.com/paperdetail.php?paperId=1ca5318b34ad00e5728c359db5e0345c",
  },
];

export default function CodePage() {
  const router = useRouter();
  const [isExiting, setIsExiting] = useState(false);
  const { playClick } = useNeonAudio();

  useEffect(() => {
    router.prefetch("/fullstack");
  }, [router]);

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
    <main className="relative min-h-screen w-full bg-black text-white overflow-x-hidden font-sans">
      <div className="absolute inset-0 z-0 opacity-20 pointer-events-none" style={{ backgroundImage: 'linear-gradient(#333 1px, transparent 1px), linear-gradient(90deg, #333 1px, transparent 1px)', backgroundSize: '40px 40px' }} />

      <AnimatePresence>
        {isExiting && (
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.62, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-[100] bg-white origin-right pointer-events-none"
          />
        )}
      </AnimatePresence>

      <div className="w-full p-5 sm:p-8 md:p-12 flex justify-between items-start z-50 relative">
        <div className="flex flex-col">
          <motion.h1 initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="text-3xl sm:text-4xl font-black uppercase tracking-tighter text-white">Programming</motion.h1>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 0.4 }} transition={{ delay: 0.2 }} className="flex items-center gap-3 mt-2 font-mono">
            <span className="text-[10px] tracking-[0.35em] uppercase text-green-500">System.Ready</span>
            <motion.div animate={{ opacity: [1, 0, 1] }} transition={{ duration: 1, repeat: Infinity, ease: "linear" }} className="w-2 h-4 bg-green-500" />
            <span className="hidden sm:inline text-[9px] tracking-[0.2em] uppercase text-zinc-500">· Esc to return</span>
          </motion.div>
        </div>
        <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} className="pointer-events-auto z-50 relative">
          <div className="w-16 h-16 scale-75 origin-top-right"><YinYangButton onClick={handleReturn} text="" activePage="yang" /></div>
        </motion.div>
      </div>

      <div className="relative z-20 w-full max-w-4xl mx-auto px-5 sm:px-8 pb-28 mt-6 sm:mt-10">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
          className="mb-10 pb-8 border-b border-zinc-800 font-mono text-xs text-zinc-400 space-y-2"
        >
          <p className="text-[10px] tracking-[0.3em] uppercase text-zinc-500">
            [PROFILE] Tanish Adke · B.Tech AI &amp; DS &apos;27 (Shivaji University)
          </p>
          <p className="leading-relaxed">
            <span className="text-green-500">EXP:</span> Software Development Intern, Daksha Dies and Moulds (Oct–Dec 2026) — Next.js / TypeScript / Tailwind platform, ~200 ms gateway &amp; auth optimization, internal RAG doc search.
          </p>
          <p className="leading-relaxed">
            <span className="text-green-500">PUB:</span>{" "}
            <a
              href="https://www.irjmets.com/paperdetail.php?paperId=1ca5318b34ad00e5728c359db5e0345c"
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-zinc-700 hover:text-white hover:decoration-white transition-colors"
            >
              IRJMETS (Nov 2026) — RAG-Based Enterprise Document Assistant
            </a>{" "}
            · 1st Place Vibe Coding, TECHTREND 2.0 2K26
          </p>
          <p className="leading-relaxed">
            <span className="text-green-500">LANG:</span> English (B2–C1) · Russian (A2, active) ·{" "}
            <span className="text-green-500">TZ:</span> IST (MSK+2.5, Remote)
          </p>
          <div className="flex flex-wrap gap-5 pt-2 text-[10px] uppercase tracking-[0.2em]">
            <a href="https://t.me/TanishAdke" target="_blank" rel="noopener noreferrer" className="text-zinc-400 hover:text-white border-b border-zinc-800 hover:border-white pb-0.5 transition-colors">
              [Telegram]
            </a>
            <a href="https://github.com/TanishAdke" target="_blank" rel="noopener noreferrer" className="text-zinc-400 hover:text-white border-b border-zinc-800 hover:border-white pb-0.5 transition-colors">
              [GitHub]
            </a>
            <a href="mailto:tanishadke@gmail.com" className="text-zinc-400 hover:text-white border-b border-zinc-800 hover:border-white pb-0.5 transition-colors">
              [Email]
            </a>
            <a href="https://github.com/TanishAdke/Certificates" target="_blank" rel="noopener noreferrer" className="text-zinc-400 hover:text-white border-b border-zinc-800 hover:border-white pb-0.5 transition-colors">
              [Certificates]
            </a>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.15 }}>
          {CODE_PROJECTS.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, x: 18 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.65, delay: 0.18 + (index * 0.07), ease: [0.16, 1, 0.3, 1] }}
            >
              <CodeProject {...project} />
            </motion.div>
          ))}
        </motion.div>

        <div className="mt-10 flex justify-end font-mono text-[10px] uppercase tracking-[0.25em]">
          <a
            href="https://github.com/TanishAdke?tab=repositories"
            target="_blank"
            rel="noopener noreferrer"
            className="text-zinc-500 hover:text-white border-b border-zinc-800 hover:border-white pb-1 transition-colors"
          >
            [View all repositories on GitHub ↗]
          </a>
        </div>

        <MiniRagDemo />
      </div>
    </main>
  );
}
