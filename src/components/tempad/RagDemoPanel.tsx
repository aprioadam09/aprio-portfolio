"use client";

import { useState } from "react";
import { Database, FileText, Plus, Search } from "lucide-react";
import { usePortfolioPreferences } from "@/context/PortfolioPreferencesContext";
import {
  RAG_SAMPLE_DOCS,
  RAG_SAMPLE_QUERIES,
  runRagSimulation,
  type RagSimulationResult,
} from "@/lib/ai/ragSimulator";
import { cn } from "@/lib/utils";

export function RagDemoPanel() {
  const { locale } = usePortfolioPreferences();
  const [query, setQuery] = useState(RAG_SAMPLE_QUERIES[0]);
  const [customDoc, setCustomDoc] = useState("");
  const [showCustomInput, setShowCustomInput] = useState(false);
  const [previewDocId, setPreviewDocId] = useState<string | null>(null);
  const [result, setResult] = useState<RagSimulationResult>(() =>
    runRagSimulation(RAG_SAMPLE_QUERIES[0]),
  );

  const previewDoc = RAG_SAMPLE_DOCS.find((d) => d.id === previewDocId) ?? null;

  const handleRun = (nextQuery = query) => {
    setQuery(nextQuery);
    setResult(runRagSimulation(nextQuery, customDoc));
  };

  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-[0.95fr_1.05fr]">
      <div className="flex flex-col gap-3 rounded-sm border border-[#3A2D22] bg-[#14100C] p-4">
        <div>
          <p className="font-mono text-[10px] tracking-widest text-[#EE7D26]">
            {`LAB-03 // LOCAL RAG PIPELINE (0 MB INSTANT)`}
          </p>
          <h3 className="mt-1 font-display text-2xl text-[#F3EAD9]">
            Qdrant + Ollama RAG Simulator
          </h3>
        </div>

        {/* Step 1: Visible Indexed Knowledge Base */}
        <div className="space-y-1.5 rounded-xs border border-[#3A2D22] bg-[#1C1611] p-2.5">
          <div className="flex items-center justify-between gap-2 font-mono text-[10px]">
            <span className="font-bold text-[#F3A01E]">
              {locale === "id"
                ? "1. DOKUMEN TERINDEKS (KLIK UNTUK INTIP)"
                : "1. INDEXED KNOWLEDGE BASE (CLICK TO PEEK)"}
            </span>
            <button
              type="button"
              onClick={() => setShowCustomInput((v) => !v)}
              className="inline-flex items-center gap-1 text-[#34D399] hover:underline"
            >
              <Plus className="h-3 w-3" aria-hidden="true" />
              <span>{locale === "id" ? "Teks Sendiri" : "Add Text"}</span>
            </button>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {RAG_SAMPLE_DOCS.map((doc) => {
              const active = previewDocId === doc.id;
              return (
                <button
                  key={doc.id}
                  type="button"
                  onClick={() => setPreviewDocId(active ? null : doc.id)}
                  className={cn(
                    "inline-flex items-center gap-1 rounded-xs border px-2 py-1 font-mono text-[10px] transition-colors",
                    active
                      ? "border-[#EE7D26] bg-[#EE7D26]/20 text-[#F3EAD9]"
                      : "border-[#3A2D22] bg-[#14100C] text-[#B3A38E] hover:border-[#EE7D26]/60",
                  )}
                >
                  <FileText className="h-3 w-3 text-[#EE7D26]" aria-hidden="true" />
                  <span>{doc.source}</span>
                </button>
              );
            })}
          </div>

          {previewDoc && (
            <p className="rounded-xs border border-[#3A2D22] bg-[#14100C] p-2 text-[11px] leading-relaxed text-[#B3A38E]">
              {previewDoc.content}
            </p>
          )}

          {showCustomInput && (
            <textarea
              rows={2}
              value={customDoc}
              onChange={(e) => setCustomDoc(e.target.value)}
              placeholder={
                locale === "id"
                  ? "Tempel paragraf catatan/dokumenmu sendiri, lalu klik RUN..."
                  : "Paste your own note or paragraph here, then click RUN..."
              }
              className="w-full rounded-xs border border-[#3A2D22] bg-[#14100C] p-2 font-mono text-[11px] text-[#F3EAD9] placeholder:text-[#B3A38E]/50 focus:border-[#EE7D26] focus:outline-none"
            />
          )}
        </div>

        {/* Step 2: Ask or Pick a Sample Question */}
        <div className="space-y-1.5">
          <p className="font-mono text-[10px] font-bold text-[#F3A01E]">
            {locale === "id"
              ? "2. PILIH CONTOH PERTANYAAN ATAU KETIK SENDIRI"
              : "2. PICK A SAMPLE QUESTION OR TYPE YOUR OWN"}
          </p>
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
                  ? "Tulis pertanyaan tentang dokumen di atas..."
                  : "Ask a question about the docs above..."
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
        </div>
      </div>

      {/* Step 3: 4-Stage Pipeline & Grounded Answer */}
      <div className="flex flex-col gap-3 rounded-sm border border-[#3A2D22] bg-[#14100C] p-4">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#3A2D22] pb-2 font-mono text-[10px]">
          <span className="inline-flex items-center gap-1.5 text-[#34D399]">
            <Database className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{`3. CHUNK (${result.totalChunks}) -> 768-DIM -> TOP-3`}</span>
          </span>
          <span className="tabular-nums text-[#F3A01E]">
            {`${result.retrievalMs}ms`}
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
            {`GROUNDED SYNTHESIS // QWEN3:4B PATTERN`}
          </p>
          <p>{result.answer}</p>
        </div>
      </div>
    </div>
  );
}
