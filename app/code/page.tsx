"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import CodeProject from "@/components/CodeProject";
import YinYangButton from "@/components/YinYangButton";
import { useNeonAudio } from "@/app/hooks/useNeonAudio";

const CODE_PROJECTS = [
  {
    id: "hybrid-rag-studio",
    title: "Hybrid RAG Studio",
    role: "Solo",
    description:
      "Zero-Docker, local-first Hybrid RAG engine with from-scratch Okapi BM25 (EN + RU/Cyrillic tokenization & stopwords), local LSA dense search, Reciprocal Rank Fusion (RRF), stage-2 feature reranking, citation auditing, and an automated eval harness (Recall@3 1.000, MRR 1.000 on EN/RU corpora). Includes optional Docker Compose and 7/7 pytest CI.",
    techStack: ["Python", "FastAPI", "BM25 + RRF", "LSA", "Docker", "pytest"],
    githubUrl: "https://github.com/TanishAdke/hybrid-rag-studio",
  },
  {
    id: "victus-thermal-rs",
    title: "Victus Thermal Controller (Rust)",
    role: "Solo",
    description:
      "Low-level thermal controller for HP Victus (AMD SmartShift) laptops built with direct ADLX/RyzenAdj FFI and a native powrprof CPPC boost fallback. Cut GPU temps and improved sustained gaming performance from 99°C / 33 FPS to ~81°C / 60 FPS.",
    techStack: ["Rust", "egui", "Win32 FFI", "AMD ADLX", "RyzenAdj"],
    githubUrl: "https://github.com/TanishAdke/victus-thermal-rs",
  },
  {
    id: "b2b-client-portal",
    title: "B2B Client Portal",
    role: "Solo",
    description:
      "Interactive RU/EN B2B buyer portal prototype tracking order processing status in real time with a client-side PDF 1.4 invoice generator and Vitest unit tests.",
    techStack: ["React 19", "TypeScript", "Vite", "Tailwind CSS", "Vitest"],
    githubUrl: "https://github.com/TanishAdke/b2b-client-portal",
    liveUrl: "https://tanishadke.github.io/b2b-client-portal/",
  },
  {
    id: "lut-generator",
    title: "Cinematic 3D LUT Generator",
    role: "Solo",
    description:
      "Desktop color-grading pipeline that extracts dominant palettes from reference images using K-Means clustering in CIELAB space and exports .cube 3D LUTs with luminance-based split toning and smoothstep interpolation.",
    techStack: ["Python", "OpenCV", "NumPy", "scikit-learn", "CustomTkinter"],
    githubUrl: "https://github.com/TanishAdke/LUT-Generator",
  },
  {
    id: "gesture-combat",
    title: "Gesture Combat Controller",
    role: "Solo",
    description:
      "Browser-based real-time MediaPipe hand-gesture controller that streams low-latency input events over WebSockets to a local Python server.",
    techStack: ["JavaScript", "MediaPipe", "WebSockets", "Python"],
    githubUrl: "https://github.com/TanishAdke/Gesture-Combat-Controller",
  },
  {
    id: "enterprise-rag",
    title: "Enterprise AI Knowledge Assistant",
    role: "Team · IRJMETS",
    description:
      "Multi-tenant enterprise RAG knowledge assistant and peer-reviewed IRJMETS publication (Nov 2026). Owned PDF/DOCX/TXT parsing, multi-strategy chunking, Qdrant vector DB integration with client_id tenant isolation, and Docker Compose architecture.",
    techStack: ["Python", "FastAPI", "LangChain", "Qdrant", "PostgreSQL", "Docker"],
    githubUrl: "https://github.com/TanishAdke/Enterprise-AI-Knowledge-Assistant",
    paperUrl: "https://www.irjmets.com/paperdetail.php?paperId=1ca5318b34ad00e5728c359db5e0345c",
  },
  {
    id: "yin-and-yang",
    title: "Yin & Yang Portfolio",
    role: "Solo",
    description:
      "Competition-winning dual-state portfolio built around the Yin & Yang philosophy, combining Framer Motion choreography with the Web Audio API.",
    techStack: ["Next.js", "TypeScript", "Framer Motion", "Tailwind CSS"],
    githubUrl: "https://github.com/TanishAdke/Yin-and-Yang",
    liveUrl: "https://zenith-ta.vercel.app/",
  },
  {
    id: "cloudops-sim",
    title: "CloudOps Environment Simulator",
    role: "Team · Meta Hackathon",
    description:
      "OpenEnv-compliant CloudOps simulation environment for evaluating AI agents on DevOps tasks (GET, RESET, STATE, STEP, END actions).",
    techStack: ["Python", "FastAPI", "Docker", "OpenEnv"],
    githubUrl: "https://github.com/TanishAdke/Cloud-Simulation",
  },
  {
    id: "voice-stress-ai",
    title: "AI Voice Stress Detection System",
    role: "Team",
    description:
      "Full-stack application analyzing vocal frequency patterns to score conversational stress. Contributed frontend architecture and voice-separation research.",
    techStack: ["Next.js", "TypeScript", "FastAPI", "librosa"],
    githubUrl: "https://github.com/TanishAdke/AI-Voice-Stress-Detection-System",
  },
  {
    id: "socket-chat",
    title: "SocketChat-JavaFX",
    role: "Solo",
    description:
      "Multi-threaded client-server LAN chat application using ServerSocket, ExecutorService thread pools, ConcurrentHashMap session management, and a JavaFX UI.",
    techStack: ["Java", "JavaFX", "TCP Sockets"],
    githubUrl: "https://github.com/TanishAdke/SocketChat-JavaFX",
  },
];

export default function CodePage() {
  const router = useRouter();
  const [isExiting, setIsExiting] = useState(false);
  const { playClick } = useNeonAudio();

  useEffect(() => {
    router.prefetch("/fullstack");
  }, [router]);

  const handleReturn = () => {
    playClick();
    setIsExiting(true);
    setTimeout(() => router.push("/fullstack"), 420);
  };

  return (
    <main className="relative min-h-screen w-full bg-black text-white overflow-x-hidden font-sans">
      <div className="absolute inset-0 z-0 opacity-20 pointer-events-none" style={{ backgroundImage: 'linear-gradient(#333 1px, transparent 1px), linear-gradient(90deg, #333 1px, transparent 1px)', backgroundSize: '40px 40px' }} />

      <AnimatePresence>
        {isExiting && <motion.div initial={{ width: 0 }} animate={{ width: "100vw" }} transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }} className="fixed top-0 right-0 bottom-0 z-[100] bg-white pointer-events-none" />}
      </AnimatePresence>

      <div className="w-full p-8 md:p-12 flex justify-between items-start z-50 relative">
        <div className="flex flex-col">
          <motion.h1 initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="text-4xl font-black uppercase tracking-tighter text-white">Programming</motion.h1>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 0.4 }} transition={{ delay: 0.2 }} className="flex items-center gap-4 mt-2 font-mono">
            <span className="text-[10px] tracking-[0.4em] uppercase text-green-500">System.Ready</span>
            <motion.div animate={{ opacity: [1, 0, 1] }} transition={{ duration: 1, repeat: Infinity, ease: "linear" }} className="w-2 h-4 bg-green-500" />
          </motion.div>
        </div>
        <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} className="pointer-events-auto z-50 relative">
          <div className="w-16 h-16 scale-75 origin-top-right"><YinYangButton onClick={handleReturn} text="" activePage="yang" /></div>
        </motion.div>
      </div>

      <div className="relative z-20 w-full max-w-4xl mx-auto px-8 pb-24 mt-10">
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
            <motion.div key={project.id} initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.3, delay: 0.15 + (index * 0.035) }}>
              <CodeProject {...project} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </main>
  );
}
