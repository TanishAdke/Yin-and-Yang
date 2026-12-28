"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useNeonAudio } from "@/app/hooks/useNeonAudio";

const EMAIL = "tanishadke@gmail.com";

export default function PortfolioDock() {
  const pathname = usePathname();
  const { playHover, playClick } = useNeonAudio();
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    playClick();
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  // Route-aware placement so the dock never collides with page titles or letterbox bars
  let positionClass = "bottom-5 left-1/2 -translate-x-1/2";
  if (pathname === "/showcase") {
    positionClass = "bottom-[6vh] translate-y-1/2 left-1/2 -translate-x-1/2";
  } else if (pathname === "/fullstack") {
    positionClass = "top-5 right-5 max-md:top-auto max-md:bottom-[92px] max-md:right-auto max-md:left-1/2 max-md:-translate-x-1/2";
  }

  const navClass = (active: boolean) =>
    `px-2 py-1 transition-colors whitespace-nowrap ${
      active ? "text-white" : "text-zinc-400 hover:text-white"
    }`;

  return (
    <nav
      aria-label="Quick navigation and resume"
      className={`fixed z-[80] ${positionClass} flex items-center gap-1 sm:gap-1.5 px-3 py-1.5 rounded-full bg-zinc-950/88 text-zinc-200 border border-white/15 backdrop-blur-md shadow-xl font-mono text-[10px] uppercase tracking-[0.16em] max-w-[96vw] overflow-x-auto no-scrollbar`}
    >
      <Link
        href="/"
        onMouseEnter={playHover}
        onClick={playClick}
        className={navClass(pathname === "/")}
      >
        Home
      </Link>
      <Link
        href="/showcase"
        onMouseEnter={playHover}
        onClick={playClick}
        className={navClass(pathname === "/showcase")}
      >
        Showcase
      </Link>
      <Link
        href="/code"
        onMouseEnter={playHover}
        onClick={playClick}
        className={navClass(pathname === "/code")}
      >
        Projects
      </Link>

      <span className="h-3 w-[1px] bg-white/15 mx-0.5 shrink-0" aria-hidden="true" />

      <a
        href="/resume/Tanish_Adke_Resume_EN.pdf"
        target="_blank"
        rel="noopener noreferrer"
        onMouseEnter={playHover}
        onClick={playClick}
        title="Download English Resume (PDF)"
        className="px-2 py-1 text-emerald-400 hover:text-emerald-300 transition-colors whitespace-nowrap"
      >
        CV&nbsp;EN
      </a>
      <a
        href="/resume/Tanish_Adke_Resume_RU.pdf"
        target="_blank"
        rel="noopener noreferrer"
        onMouseEnter={playHover}
        onClick={playClick}
        title="Download Russian Resume (PDF)"
        className="px-1.5 py-1 text-emerald-400/80 hover:text-emerald-300 transition-colors whitespace-nowrap"
      >
        RU
      </a>

      <span className="h-3 w-[1px] bg-white/15 mx-0.5 shrink-0" aria-hidden="true" />

      <a
        href="https://github.com/TanishAdke"
        target="_blank"
        rel="noopener noreferrer"
        onMouseEnter={playHover}
        onClick={playClick}
        className="px-1.5 py-1 text-zinc-400 hover:text-white transition-colors whitespace-nowrap"
      >
        GH
      </a>
      <a
        href="https://t.me/TanishAdke"
        target="_blank"
        rel="noopener noreferrer"
        onMouseEnter={playHover}
        onClick={playClick}
        className="px-1.5 py-1 text-zinc-400 hover:text-white transition-colors whitespace-nowrap"
      >
        TG
      </a>
      <button
        type="button"
        onMouseEnter={playHover}
        onClick={handleCopyEmail}
        title={`Copy ${EMAIL}`}
        className="px-2 py-1 text-zinc-400 hover:text-white transition-colors whitespace-nowrap cursor-pointer"
      >
        {copied ? "Copied!" : "Email"}
      </button>
    </nav>
  );
}
