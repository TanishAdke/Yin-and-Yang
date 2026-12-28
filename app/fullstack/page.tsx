"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import YinYangButton from "@/components/YinYangButton";
import BackgroundEffects from "@/components/BackgroundEffects";
import MagneticWrapper from "@/components/MagneticWrapper";
import { useNeonAudio } from "@/app/hooks/useNeonAudio";

export default function FullStackPage() {
  const router = useRouter();
  const [exitTarget, setExitTarget] = useState<"showcase" | "code" | "center" | null>(null);
  const { playHover, playClick } = useNeonAudio();

  const cinematicEase = [0.16, 1, 0.3, 1] as const;

  useEffect(() => {
    router.prefetch("/showcase");
    router.prefetch("/code");
    router.prefetch("/");
  }, [router]);

  const handleTransition = (target: "showcase" | "code" | "center") => {
    if (exitTarget) return;
    playClick();
    setExitTarget(target);

    const delay = target === "showcase" ? 720 : 620;

    setTimeout(() => {
      if (target === "showcase") router.push("/showcase");
      else if (target === "code") router.push("/code");
      else router.push("/");
    }, delay);
  };

  const skills = {
    frontend: [
      { name: "React 19 / Next.js", proof: "Daksha", level: "90%" },
      { name: "TypeScript / TSX", proof: "Strict", level: "88%" },
      { name: "Tailwind CSS", proof: "4+ Apps", level: "86%" },
      { name: "UI/UX & Motion", proof: "1st Place", level: "82%" },
    ],
    systems: [
      { name: "Hybrid RAG & LLMs", proof: "IRJMETS", level: "88%" },
      { name: "FastAPI / PostgreSQL", proof: "Multi-Tenant", level: "84%" },
      { name: "Docker / CI / Eval", proof: "7/7 Tests", level: "80%" },
      { name: "Rust / C++ Systems", proof: "99°C→81°C", level: "78%" },
    ],
    integration: [
      { name: "AI Product Engineering", level: "90%" },
      { name: "End-to-End Architecture", level: "86%" },
      { name: "Performance & UX", level: "84%" },
    ],
  };

  return (
    <main className="relative min-h-[100dvh] md:h-screen w-full overflow-x-hidden md:overflow-hidden font-sans bg-black">
      {/* Desktop Split Backdrop */}
      <div className="hidden md:flex absolute inset-0 z-0">
        <div className="flex-1 bg-white" />
        <div className="flex-1 bg-black" />
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.85, ease: cinematicEase }}
        className="hidden md:block absolute inset-0 z-10 pointer-events-none"
      >
        <BackgroundEffects intensity="high" showLines={true} />
      </motion.div>

      <AnimatePresence>
        {exitTarget === "showcase" && (
          <motion.div className="fixed inset-0 z-[100] pointer-events-none flex">
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.68, ease: cinematicEase }}
              className="fixed inset-0 bg-white origin-left z-10"
            />
            <motion.div
              initial={{ y: "-100%" }}
              animate={{ y: 0 }}
              transition={{ duration: 0.52, ease: cinematicEase, delay: 0.12 }}
              className="absolute top-0 left-0 w-full h-[12vh] bg-black z-30"
            />
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              transition={{ duration: 0.52, ease: cinematicEase, delay: 0.12 }}
              className="absolute bottom-0 left-0 w-full h-[12vh] bg-black z-30"
            />
          </motion.div>
        )}

        {(exitTarget === "code" || exitTarget === "center") && (
          <motion.div
            initial={{ clipPath: "circle(0% at 50% 50%)" }}
            animate={{ clipPath: "circle(150% at 50% 50%)" }}
            transition={{ duration: 0.62, ease: [0.22, 1, 0.36, 1] }}
            className={`fixed inset-0 z-[100] ${
              exitTarget === "code" ? "bg-black" : "bg-white"
            }`}
          />
        )}
      </AnimatePresence>

      {/* Top Brand Header (responsive tracking so it never wraps or clips) */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.85, delay: 0.15 }}
        className="md:absolute md:top-8 w-full flex justify-center pointer-events-none z-[60] bg-white md:bg-transparent pt-6 pb-2 md:py-0"
      >
        <div className="flex w-full max-w-[100vw] text-[10px] md:text-[12px] font-black tracking-[0.35em] md:tracking-[1.2em] lg:tracking-[1.6em] uppercase px-4 md:px-0">
          <div className="w-1/2 text-right pr-3 md:pr-4 text-black md:mix-blend-difference whitespace-nowrap">
            Tanish Adke
          </div>
          <div className="w-1/2 text-left pl-3 md:pl-4 text-zinc-500 md:text-white whitespace-nowrap">
            AI &amp; DS &apos;27
          </div>
        </div>
      </motion.div>

      {/* Main Split Panels — stacked cleanly on mobile, side-by-side on desktop */}
      <div className="relative z-20 w-full md:h-full flex flex-col md:flex-row pointer-events-none md:pb-36 md:pt-16">
        {/* Left / Top: Frontend & Product */}
        <section className="flex-1 bg-white md:bg-transparent px-6 py-12 md:py-0 md:px-8 md:pr-32 lg:pr-36 flex flex-col justify-center items-center md:items-end md:border-r md:border-zinc-100/50 pointer-events-auto">
          <div className="w-full max-w-[20rem] xl:max-w-[21rem] flex flex-col items-center md:items-end text-center md:text-right">
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.35 }}
              transition={{ duration: 0.7, delay: 0.14 }}
              className="text-[9px] font-black tracking-[0.6em] uppercase text-black mb-2"
            >
              Yin
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.85, ease: cinematicEase, delay: 0.08 }}
              className="text-4xl xl:text-5xl font-black uppercase tracking-tighter text-black mb-6 whitespace-nowrap"
            >
              Frontend
            </motion.h2>

            <div className="space-y-4 w-full">
              {skills.frontend.map((s, i) => {
                // Crescent curve applied on desktop via CSS translate-x classes only
                const curveClass =
                  i === 1 || i === 2 ? "md:-translate-x-7" : "md:-translate-x-2.5";

                return (
                  <motion.div
                    key={s.name}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.7,
                      ease: cinematicEase,
                      delay: 0.18 + i * 0.07,
                    }}
                    onMouseEnter={playHover}
                    className={`w-full ${curveClass}`}
                  >
                    <MagneticWrapper className="w-full py-2 group/skill cursor-default">
                      <div className="flex justify-between md:flex-row-reverse items-baseline text-[10px] font-bold uppercase text-black/55 group-hover/skill:text-black mb-2 transition-colors duration-300 gap-3">
                        <span className="tracking-widest group-hover/skill:tracking-[0.2em] transition-all duration-300 whitespace-nowrap">
                          {s.name}
                        </span>
                        <span className="font-mono text-[9px] text-black/45 group-hover/skill:text-black/80 whitespace-nowrap">
                          {s.proof}
                        </span>
                      </div>
                      <div className="h-[2px] w-full bg-zinc-200 overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: s.level }}
                          transition={{
                            duration: 1.0,
                            ease: cinematicEase,
                            delay: 0.28 + i * 0.07,
                          }}
                          className="h-full bg-zinc-400 group-hover/skill:bg-black transition-colors duration-300"
                        />
                      </div>
                    </MagneticWrapper>
                  </motion.div>
                );
              })}
            </div>

            <motion.button
              onClick={() => handleTransition("showcase")}
              onMouseEnter={playHover}
              whileTap={{ scale: 0.95 }}
              className="mt-8 px-8 py-3 border border-black text-black text-[10px] font-black uppercase tracking-[0.2em] hover:bg-black hover:text-white transition-colors duration-300 cursor-pointer"
            >
              View UI Work
            </motion.button>
          </div>
        </section>

        {/* Mobile Divider Yin-Yang */}
        <div className="flex md:hidden items-center justify-center bg-gradient-to-b from-white via-white/50 to-black py-2 pointer-events-auto z-30">
          <div className="bg-white rounded-full p-1.5 shadow-2xl scale-75">
            <YinYangButton
              onClick={() => handleTransition("center")}
              text=""
              activePage="both"
            />
          </div>
        </div>

        {/* Right / Bottom: AI & Systems */}
        <section className="flex-1 bg-black md:bg-transparent px-6 py-12 pb-24 md:py-0 md:pb-0 md:px-8 md:pl-32 lg:pl-36 flex flex-col justify-center items-center md:items-start pointer-events-auto">
          <div className="w-full max-w-[20rem] xl:max-w-[21rem] flex flex-col items-center md:items-start text-center md:text-left">
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.35 }}
              transition={{ duration: 0.7, delay: 0.14 }}
              className="text-[9px] font-black tracking-[0.6em] uppercase text-white mb-2"
            >
              Yang
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.85, ease: cinematicEase, delay: 0.08 }}
              className="text-4xl xl:text-5xl font-black uppercase tracking-tighter text-white mb-6 whitespace-nowrap"
            >
              AI &amp; Systems
            </motion.h2>

            <div className="space-y-4 w-full">
              {skills.systems.map((s, i) => {
                const curveClass =
                  i === 1 || i === 2 ? "md:translate-x-7" : "md:translate-x-2.5";

                return (
                  <motion.div
                    key={s.name}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.7,
                      ease: cinematicEase,
                      delay: 0.18 + i * 0.07,
                    }}
                    onMouseEnter={playHover}
                    className={`w-full ${curveClass}`}
                  >
                    <MagneticWrapper className="w-full py-2 group/skill cursor-default">
                      <div className="flex justify-between items-baseline text-[10px] font-bold uppercase text-white/55 group-hover/skill:text-white mb-2 transition-colors duration-300 gap-3">
                        <span className="tracking-widest group-hover/skill:tracking-[0.2em] transition-all duration-300 whitespace-nowrap">
                          {s.name}
                        </span>
                        <span className="font-mono text-[9px] text-white/45 group-hover/skill:text-white/80 whitespace-nowrap">
                          {s.proof}
                        </span>
                      </div>
                      <div className="h-[2px] w-full bg-zinc-800 overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: s.level }}
                          transition={{
                            duration: 1.0,
                            ease: cinematicEase,
                            delay: 0.28 + i * 0.07,
                          }}
                          className="h-full bg-zinc-600 group-hover/skill:bg-white transition-colors duration-300"
                        />
                      </div>
                    </MagneticWrapper>
                  </motion.div>
                );
              })}
            </div>

            <motion.button
              onClick={() => handleTransition("code")}
              onMouseEnter={playHover}
              whileTap={{ scale: 0.95 }}
              className="mt-8 px-8 py-3 border border-white text-white text-[10px] font-black uppercase tracking-[0.2em] hover:bg-white hover:text-black transition-colors duration-300 cursor-pointer"
            >
              View Code
            </motion.button>
          </div>
        </section>
      </div>

      {/* Desktop Center Yin-Yang Button */}
      <div className="hidden md:flex absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-[60] items-center justify-center pointer-events-auto">
        <div className="bg-white rounded-full p-2 shadow-2xl">
          <YinYangButton
            onClick={() => handleTransition("center")}
            text=""
            activePage="both"
          />
        </div>
      </div>

      {/* Core Integrations Footer (static bottom flow on mobile, pinned on desktop) */}
      <motion.div
        initial={{ y: 24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.85, ease: cinematicEase, delay: 0.35 }}
        className="relative md:absolute md:bottom-0 w-full bg-zinc-950/90 backdrop-blur-lg border-t border-white/10 py-4 pb-20 md:py-3 md:pb-3 flex flex-wrap justify-center items-center gap-x-10 gap-y-2 z-[60] pointer-events-auto"
      >
        <div className="w-full text-center">
          <span className="text-[8px] font-black tracking-[0.7em] md:tracking-[1em] uppercase text-zinc-500">
            Core Integrations
          </span>
        </div>
        <div className="flex flex-wrap justify-center gap-x-6 md:gap-x-8 px-4">
          {skills.integration.map((s, i) => (
            <div key={s.name} className="flex flex-col items-center" onMouseEnter={playHover}>
              <MagneticWrapper className="flex flex-col items-center py-1.5 group cursor-default">
                <span className="text-[9px] font-bold uppercase text-white/55 group-hover:text-white transition-colors duration-300 mb-1">
                  {s.name}
                </span>
                <div className="w-20 md:w-24 h-[1px] bg-white/10">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: s.level }}
                    transition={{
                      duration: 0.9,
                      ease: cinematicEase,
                      delay: 0.48 + i * 0.08,
                    }}
                    className="h-full bg-zinc-500 group-hover:bg-white transition-colors duration-300"
                  />
                </div>
              </MagneticWrapper>
            </div>
          ))}
        </div>
      </motion.div>
    </main>
  );
}
