"use client";

import { useState } from "react";
import { Database, Search } from "lucide-react";
import { usePortfolioPreferences } from "@/context/PortfolioPreferencesContext";
import {
  RAG_SAMPLE_QUERIES,
  runRagSimulation,
  type RagSimulationResult,
} from "@/lib/ai/ragSimulator";

export function RagDemoPanel() {
  const { locale } = usePortfolioPreferences();
  const [query, setQuery] = useState(RAG_SAMPLE_QUERIES[0]);
  const [customDoc, setCustomDoc] = useState("");
  const [result, setResult] = useState<RagSimulationResult>(() =>
    runRagSimulation(RAG_SAMPLE_QUERIES[0]),
  );

  const handleRun = (nextQuery = query) => {
    setQuery(nextQuery);
    setResult(runRagSimulation(nextQuery, customDoc));
  };

  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-[0.95fr_1.05fr]">
      <div className="flex flex-col gap-3 rounded-sm border border-[#3A2D22] bg-[#14100C] p-4">
        <div>
          <p className="font-mono text-[10px] tracking-widest text-[#EE7D26]">
            LAB-03 // LOCAL RAG PIPELINE (0 MB INSTANT)
          </p>
          <h3 className="mt-1 font-display text-2xl text-[#F3EAD9]">
            Qdrant + Ollama RAG Simulator
          </h3>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleRun(query);
          }}
          className="flex gap-1.5"
        >
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            data-testid="rag-query-input"
            placeholder={
              locale === "id"
                ? "Tulis pertanyaan tentang dokumen..."
                : "Ask a question across indexed docs..."
            }
            className="min-w-0 flex-1 rounded-xs border border-[#3A2D22] bg-[#1C1611] px-3 py-2 font-mono text-xs text-[#F3EAD9] focus:border-[#EE7D26] focus:outline-none"
          />
          <button
            type="submit"
            data-testid="rag-run-btn"
            className="inline-flex min-h-9 items-center gap-1.5 rounded-xs bg-[#EE7D26] px-3 font-mono text-xs font-bold text-[#14100C] hover:bg-[#F3A01E]"
          >
            <Search className="h-3.5 w-3.5" aria-hidden="true" />
            <span>RUN</span>
          </button>
        </form>

        <div className="flex flex-wrap gap-1.5">
          {RAG_SAMPLE_QUERIES.map((sq) => (
            <button
              key={sq}
              type="button"
              onClick={() => handleRun(sq)}
              className="rounded-xs border border-[#3A2D22] bg-[#1C1611] px-2 py-1 text-left font-mono text-[10px] text-[#B3A38E] hover:border-[#EE7D26] hover:text-[#F3EAD9]"
            >
              {sq}
            </button>
          ))}
        </div>

        <textarea
          rows={3}
          value={customDoc}
          onChange={(e) => setCustomDoc(e.target.value)}
          placeholder={
            locale === "id"
              ? "Opsional: tempel teks dokumen tambahan untuk ikut di-chunk dan dicari..."
              : "Optional: paste custom text here to index into the live chunker..."
          }
          className="rounded-xs border border-[#3A2D22] bg-[#1C1611] p-2.5 font-mono text-[11px] text-[#F3EAD9] placeholder:text-[#B3A38E]/50 focus:border-[#EE7D26] focus:outline-none"
        />
      </div>

      <div className="flex flex-col gap-3 rounded-sm border border-[#3A2D22] bg-[#14100C] p-4">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#3A2D22] pb-2 font-mono text-[10px]">
          <span className="inline-flex items-center gap-1.5 text-[#34D399]">
            <Database className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{`${result.totalChunks} CHUNKS · ${result.embeddingDim}-DIM`}</span>
          </span>
          <span className="tabular-nums text-[#F3A01E]">
            {`QDRANT TOP-3 · ${result.retrievalMs}ms`}
          </span>
        </div>

        <div className="space-y-2">
          {result.topChunks.map((chunk) => (
            <div
              key={chunk.chunkId}
              className="rounded-xs border border-[#3A2D22] bg-[#1C1611] p-2.5"
            >
              <div className="flex items-center justify-between font-mono text-[10px]">
                <span className="font-bold text-[#EE7D26]">
                  {`[${chunk.chunkId}] ${chunk.docTitle}`}
                </span>
                <span className="tabular-nums text-[#34D399]">
                  {`cos ${chunk.score.toFixed(2)}`}
                </span>
              </div>
              <p className="mt-1 line-clamp-2 text-[11px] leading-relaxed text-[#B3A38E]">
                {chunk.text}
              </p>
            </div>
          ))}
        </div>

        <div
          data-testid="rag-answer-output"
          className="rounded-xs border border-[#34D399]/40 bg-[#1C1611] p-3 text-xs leading-relaxed text-[#F3EAD9]"
        >
          <p className="mb-1 font-mono text-[10px] font-bold text-[#34D399]">
            GROUNDED SYNTHESIS // QWEN3:4B PATTERN
          </p>
          <p>{result.answer}</p>
        </div>
      </div>
    </div>
  );
}
