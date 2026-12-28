"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import Link from "next/link";
import YinYangButton from "@/components/YinYangButton";
import BackgroundEffects from "@/components/BackgroundEffects";
import MagneticWrapper from "@/components/MagneticWrapper";
import { useNeonAudio } from "@/app/hooks/useNeonAudio"; // 1. Imported the audio hook

const skills = [
  { name: "React 19 / Next.js", proof: "Daksha · B2B", level: 90 },
  { name: "TypeScript (TSX)", proof: "Prod · Strict", level: 88 },
  { name: "Tailwind CSS", proof: "4+ Shipped", level: 86 },
  { name: "Framer Motion / UI", proof: "1st Place UI", level: 82 },
  { name: "Vite / Vitest", proof: "Unit Tested", level: 78 },
];

export default function YinPage() {
  const router = useRouter();
  const [isExiting, setIsExiting] = useState(false);
  const [lang, setLang] = useState<"EN" | "RU">("EN");
  
  // 2. Initialized the hover sound
  const { playHover, playClick } = useNeonAudio();

  useEffect(() => {
    router.prefetch("/yang");
  }, [router]);

  const handleTransition = () => {
    setIsExiting(true);
  };

  return (
    <main className="relative min-h-[100dvh] w-full bg-white text-black overflow-x-hidden flex items-center justify-center py-12 pb-28 md:py-0 md:pb-0">
      
      <BackgroundEffects intensity="high" showLines={true} />

      {/* --- FLUID MORPH & SLIDE OVERLAY --- */}
      <AnimatePresence>
        {isExiting && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center pointer-events-none">
            
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.68, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0 bg-black"
            />

            <div className="max-w-6xl w-full px-10 grid grid-cols-1 md:grid-cols-2 gap-10 items-center relative z-10">
              
              <div className="flex justify-center">
                <motion.div
                  layoutId="yin-yang-transit"
                  transition={{ duration: 0.68, ease: [0.16, 1, 0.3, 1] }}
                  onLayoutAnimationComplete={() => router.push("/yang")}
                  className="rounded-full p-2"
                >
                  <YinYangButton activePage="yang" text="" onClick={() => {}} />
                </motion.div>
              </div>

              <div />
            </div>
          </div>
        )}
      </AnimatePresence>

      {/* Main Content Grid */}
      <motion.div 
        animate={{ opacity: isExiting ? 0 : 1 }}
        transition={{ duration: 0.3 }}
        className="max-w-6xl w-full px-6 sm:px-10 grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-10 items-center z-10"
      >
        <div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl sm:text-6xl lg:text-7xl font-black uppercase mb-3 leading-[0.95]"
          >
            Tanish Adke
          </motion.h1>
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <p className="text-xs sm:text-sm tracking-[0.18em] sm:tracking-[0.22em] uppercase opacity-60">
              {lang === "EN"
                ? "B.Tech AI & DS '27 • Frontend & Product"
                : "ИИ и анализ данных '27 • Frontend и Product"}
            </p>
            <div className="flex items-center border border-black/15 font-mono text-[9px] uppercase tracking-widest">
              {(["EN", "RU"] as const).map((code) => (
                <button
                  key={code}
                  type="button"
                  onMouseEnter={playHover}
                  onClick={() => {
                    playClick();
                    setLang(code);
                  }}
                  className={`px-2 py-0.5 transition-colors cursor-pointer ${
                    lang === code ? "bg-black text-white font-bold" : "text-black/50 hover:text-black"
                  }`}
                >
                  {code}
                </button>
              ))}
            </div>
          </div>
          <p className="text-xs sm:text-sm text-black/60 mb-8 max-w-md leading-relaxed">
            {lang === "EN" ? (
              <>
                AI / Fullstack Engineer building RAG pipelines and crisp web interfaces. Open to remote Junior &amp; Intern roles <span className="font-mono text-black/80">(IST / MSK+2.5)</span>.
              </>
            ) : (
              <>
                Python / AI / Fullstack-разработчик: RAG-системы и современные веб-интерфейсы. Открыт к удалённой работе и стажировкам <span className="font-mono text-black/80">(MSK+2.5, A2 RU)</span>.
              </>
            )}
          </p>
          
          <div className="space-y-6">
            {skills.map((skill, i) => (
              <motion.div 
                key={skill.name} 
                initial={{ opacity: 0 }} 
                animate={{ opacity: 1 }} 
                transition={{ delay: i * 0.08 }}
                onMouseEnter={playHover}
              >
                <MagneticWrapper className="py-2 group cursor-default">
                  
                  <div className="flex justify-between items-baseline text-xs font-bold uppercase mb-1 text-black/60 group-hover:text-black transition-colors duration-300">
                    <span className="group-hover:tracking-[0.16em] transition-all duration-300 ease-out">
                      {skill.name}
                    </span>
                    <span className="font-mono text-[10px] tracking-[0.14em] text-black/45 group-hover:text-black/80">
                      {skill.proof}
                    </span>
                  </div>
                  
                  <div className="h-1 w-full bg-gray-100">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${skill.level}%` }}
                      transition={{ duration: 0.95, ease: [0.16, 1, 0.3, 1], delay: 0.1 + i * 0.06 }}
                      className="h-full bg-zinc-700 group-hover:bg-black transition-colors duration-300" 
                    />
                  </div>

                </MagneticWrapper>
              </motion.div>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-5 font-mono text-[11px] uppercase tracking-[0.2em]">
            <Link
              href="/code"
              onMouseEnter={playHover}
              className="text-black border-b border-black pb-0.5 hover:opacity-60 transition-opacity"
            >
              Skip to projects →
            </Link>
            <Link
              href="/showcase"
              onMouseEnter={playHover}
              className="text-black/50 hover:text-black border-b border-black/20 hover:border-black pb-0.5 transition-colors"
            >
              UI Showcase
            </Link>
          </div>
        </div>

        {/* STARTING POSITION */}
        <div className="flex justify-center">
          {!isExiting && (
            <motion.div layoutId="yin-yang-transit">
              <YinYangButton 
                onClick={handleTransition} 
                text="Go Yang" 
                activePage="yin" 
              />
            </motion.div>
          )}
        </div>
      </motion.div>
    </main>
  );
}