"use client";

import React, { useMemo, useState } from "react";
import { useNeonAudio } from "@/app/hooks/useNeonAudio";

interface DemoChunk {
  id: string;
  source: string;
  text: string;
  bm25: number;
  hybrid: number;
}

interface DemoQuery {
  id: string;
  label: string;
  query: string;
  lang: "EN" | "RU";
  answer: Record<"bm25" | "hybrid", string>;
  chunks: DemoChunk[];
}

const DEMO_QUERIES: DemoQuery[] = [
  {
    id: "rrf",
    label: "RRF formula",
    lang: "EN",
    query: "How does Hybrid RAG Studio merge sparse and dense rankings?",
    answer: {
      bm25: "Lexical Okapi BM25 matches exact term overlap on k1=1.5, b=0.75 [1], missing semantic paraphrasing captured by dense LSA [2].",
      hybrid:
        "Reciprocal Rank Fusion merges sparse BM25 and dense LSA via 1 / (k + rank) with k=60 [1], then stage-2 feature reranking boosts coverage and proximity [2].",
    },
    chunks: [
      {
        id: "c1",
        source: "rag_architecture.md",
        text: "RRF combines incompatible sparse and dense scores using 1 / (k + rank), avoiding fragile score calibration.",
        bm25: 0.62,
        hybrid: 0.96,
      },
      {
        id: "c2",
        source: "llm_evaluation.md",
        text: "Stage-2 reranking weighs query coverage, bigram hits, minimum-span proximity, and dense cosine similarity.",
        bm25: 0.41,
        hybrid: 0.89,
      },
    ],
  },
  {
    id: "ru",
    label: "Гибридный поиск (RU)",
    lang: "RU",
    query: "Зачем нужна кириллическая токенизация в BM25?",
    answer: {
      bm25: "Без кириллических стоп-слов и нормализации BM25 теряет релевантные фрагменты в русских документах [1].",
      hybrid:
        "Встроенная RU-токенизация, стоп-слова и LSA-символ-н-граммы дают Recall@3 = 1.000 и Precision@3 = 0.667 на русском корпусе при 0.89 мс [1][2].",
    },
    chunks: [
      {
        id: "r1",
        source: "ru_docs/hybrid_rag.md",
        text: "Русский корпус (7 чанков, 6 вопросов): BM25 + стоп-слова + символьные n-граммы LSA достигают MRR 1.000.",
        bm25: 0.69,
        hybrid: 0.94,
      },
      {
        id: "r2",
        source: "ru_docs/eval.md",
        text: "Реранкинг повышает Precision@3 с 0.611 до 0.667 со средней задержкой 0.89 мс локально без Docker.",
        bm25: 0.54,
        hybrid: 0.88,
      },
    ],
  },
  {
    id: "victus",
    label: "Victus thermals",
    lang: "EN",
    query: "What changed after rewriting the thermal controller in Rust?",
    answer: {
      bm25: "The controller moved from C#/.NET to Rust with direct ADLX and RyzenAdj FFI calls [1].",
      hybrid:
        "Switching to Rust + direct ADLX/RyzenAdj FFI with native powrprof CPPC fallback dropped GPU hotspot from 99°C / 33 FPS to ~81°C / 60 FPS [1][2].",
    },
    chunks: [
      {
        id: "v1",
        source: "victus-thermal-rs/README.md",
        text: "Sustained DX12 load benchmark improved from 33 FPS (30.30 ms, 99°C hotspot) to 60 FPS (16.67 ms, 81°C).",
        bm25: 0.71,
        hybrid: 0.97,
      },
      {
        id: "v2",
        source: "victus-thermal-rs/src/power.rs",
        text: "Automatic fallback to Easy Anti-Cheat–compatible Windows powrprof CPPC boost controls when SMU is locked.",
        bm25: 0.39,
        hybrid: 0.84,
      },
    ],
  },
];

export default function MiniRagDemo() {
  const [activeId, setActiveId] = useState(DEMO_QUERIES[0].id);
  const [mode, setMode] = useState<"bm25" | "hybrid">("hybrid");
  const { playHover, playClick } = useNeonAudio();

  const active = useMemo(
    () => DEMO_QUERIES.find((q) => q.id === activeId) ?? DEMO_QUERIES[0],
    [activeId]
  );

  return (
    <div className="mt-14 pt-10 border-t border-zinc-800 font-mono">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
        <div>
          <p className="text-[10px] tracking-[0.35em] uppercase text-emerald-400">
            Interactive Demo // Hybrid RAG Trace
          </p>
          <p className="text-xs text-zinc-500 mt-1 font-sans">
            Client-side preview of measured retrieval modes from{" "}
            <a
              href="https://github.com/TanishAdke/hybrid-rag-studio"
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-300 underline decoration-zinc-700 hover:text-white"
            >
              hybrid-rag-studio
            </a>{" "}
            (no backend required).
          </p>
        </div>

        <div className="flex items-center border border-zinc-800 text-[10px] uppercase tracking-widest">
          {(["bm25", "hybrid"] as const).map((m) => (
            <button
              key={m}
              type="button"
              onMouseEnter={playHover}
              onClick={() => {
                playClick();
                setMode(m);
              }}
              className={`px-3 py-1.5 transition-colors cursor-pointer ${
                mode === m
                  ? "bg-white text-black font-bold"
                  : "text-zinc-400 hover:text-white"
              }`}
            >
              {m === "bm25" ? "BM25 Only" : "Hybrid + Rerank"}
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap gap-2 mb-5">
        {DEMO_QUERIES.map((q) => (
          <button
            key={q.id}
            type="button"
            onMouseEnter={playHover}
            onClick={() => {
              playClick();
              setActiveId(q.id);
            }}
            className={`px-3 py-1 text-[10px] uppercase tracking-[0.18em] border transition-colors cursor-pointer ${
              activeId === q.id
                ? "border-emerald-400 text-emerald-300 bg-emerald-400/10"
                : "border-zinc-800 text-zinc-400 hover:text-white hover:border-zinc-600"
            }`}
          >
            [{q.lang}] {q.label}
          </button>
        ))}
      </div>

      <div className="border border-zinc-800 bg-zinc-950/80 p-5 space-y-5">
        <p className="text-xs text-zinc-400">
          <span className="text-emerald-400">&gt; query:</span>{" "}
          <span className="text-white">{active.query}</span>
        </p>

        <div className="border-l-2 border-emerald-400/70 pl-4 text-xs sm:text-sm text-zinc-200 leading-relaxed font-sans">
          {active.answer[mode]}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {active.chunks.map((chunk, idx) => {
            const score = chunk[mode];
            return (
              <div
                key={chunk.id}
                className="border border-zinc-800/90 bg-black/50 p-3.5 space-y-2"
              >
                <div className="flex items-center justify-between text-[10px] uppercase tracking-wider">
                  <span className="text-zinc-400">
                    [{idx + 1}] {chunk.source}
                  </span>
                  <span className="text-emerald-400 font-bold">
                    score {score.toFixed(2)}
                  </span>
                </div>
                <div className="h-[2px] w-full bg-zinc-800 overflow-hidden">
                  <div
                    className="h-full bg-emerald-400 transition-all duration-500 ease-out"
                    style={{ width: `${Math.round(score * 100)}%` }}
                  />
                </div>
                <p className="text-[11px] text-zinc-400 leading-relaxed font-sans">
                  {chunk.text}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
