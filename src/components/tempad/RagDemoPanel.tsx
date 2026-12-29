"use client";

import { useEffect, useRef, useState } from "react";
import {
  ChevronDown,
  ChevronUp,
  Database,
  Loader2,
  MessageSquare,
  Send,
  Square,
  Trash2,
} from "lucide-react";
import { usePortfolioPreferences } from "@/context/PortfolioPreferencesContext";
import { useTemPad } from "@/context/TemPadContext";
import { cn } from "@/lib/utils";

type RagDisplayMode = "natural" | "rag";

const TEMPLATE_QUESTIONS = {
  en: [
    "What is Aprio's current role and internship experience?",
    "Tell me about Aprio's CACNet thesis and edge benchmarks",
    "Which databases, AI frameworks, and automation tools does he use?",
    "What awards, organizations, and certificates does Aprio have?",
  ],
  id: [
    "Apa peran saat ini dan pengalaman magang Aprio?",
    "Ceritakan tentang skripsi CACNet dan hasil risetnya",
    "Tech stack AI, database, dan otomasi apa saja yang dikuasai?",
    "Prestasi, organisasi, dan sertifikat apa saja yang dimiliki Aprio?",
  ],
} as const;

function cleanNaturalText(answer: string, naturalAnswer?: string): string {
  if (naturalAnswer) return naturalAnswer;
  return answer
    .replace(/\s*\[[A-Z0-9_-]+\]/g, "")
    .replace(/\s{2,}/g, " ")
    .replace(/\s+([.,!?;:])/g, "$1")
    .trim();
}

export function RagDemoPanel() {
  const { locale } = usePortfolioPreferences();
  const {
    ragHistory,
    ragPendingQuestion,
    ragLoading,
    ragError,
    submitRagQuery,
    cancelRagQuery,
    clearRagHistory,
  } = useTemPad();

  const [query, setQuery] = useState("");
  const [displayMode, setDisplayMode] = useState<RagDisplayMode>("natural");
  const [showSourcesId, setShowSourcesId] = useState<string | null>(null);
  const [pulseSubmit, setPulseSubmit] = useState(false);
  const feedEndRef = useRef<HTMLDivElement | null>(null);
  const pulseTimerRef = useRef<number | null>(null);

  useEffect(() => {
    feedEndRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [ragHistory.length, ragPendingQuestion]);

  useEffect(() => {
    const latest = ragHistory[ragHistory.length - 1];
    if (latest) setShowSourcesId(latest.id);
  }, [ragHistory]);

  useEffect(() => {
    return () => {
      if (pulseTimerRef.current !== null) {
        window.clearTimeout(pulseTimerRef.current);
      }
    };
  }, []);

  const triggerSubmit = (rawQuestion: string) => {
    const trimmed = rawQuestion.trim();
    if (!trimmed || ragLoading) return;
    setQuery("");
    setPulseSubmit(true);
    if (pulseTimerRef.current !== null) {
      window.clearTimeout(pulseTimerRef.current);
    }
    pulseTimerRef.current = window.setTimeout(() => setPulseSubmit(false), 260);
    void submitRagQuery(trimmed, locale);
  };

  const templates = TEMPLATE_QUESTIONS[locale];

  return (
    <div className="flex h-full min-h-0 flex-col overflow-hidden rounded-sm border border-[#3A2D22] bg-[#14100C] p-4">
      {/* Pinned Header + Natural / RAG Mode Switch */}
      <div className="flex shrink-0 flex-wrap items-center justify-between gap-2 border-b border-[#3A2D22] pb-2.5">
        <div>
          <p className="font-mono text-[10px] tracking-widest text-[#EE7D26]">
            {`LAB-03 // PORTFOLIO AI ASSISTANT`}
          </p>
          <h3 className="mt-0.5 font-display text-2xl text-[#F3EAD9]">
            {locale === "id"
              ? "Tanya Apa Saja Tentang Aprio"
              : "Ask Anything About Aprio"}
          </h3>
        </div>

        <div className="flex items-center gap-1.5">
          <div
            role="group"
            aria-label="Answer display mode"
            className="inline-flex rounded-xs border border-[#3A2D22] bg-[#1C1611] p-0.5 font-mono text-[10px]"
          >
            <button
              type="button"
              data-testid="rag-mode-natural"
              onClick={() => setDisplayMode("natural")}
              className={cn(
                "inline-flex items-center gap-1 rounded-xs px-2 py-1 font-bold transition-colors",
                displayMode === "natural"
                  ? "bg-[#EE7D26] text-[#14100C]"
                  : "text-[#B3A38E] hover:text-[#F3EAD9]",
              )}
            >
              <MessageSquare className="h-3 w-3" aria-hidden="true" />
              <span>NATURAL</span>
            </button>
            <button
              type="button"
              data-testid="rag-mode-inspect"
              onClick={() => setDisplayMode("rag")}
              className={cn(
                "inline-flex items-center gap-1 rounded-xs px-2 py-1 font-bold transition-colors",
                displayMode === "rag"
                  ? "bg-[#34D399] text-[#14100C]"
                  : "text-[#B3A38E] hover:text-[#F3EAD9]",
              )}
            >
              <Database className="h-3 w-3" aria-hidden="true" />
              <span>RAG MODE</span>
            </button>
          </div>

          {ragHistory.length > 0 && (
            <button
              type="button"
              onClick={clearRagHistory}
              data-testid="rag-clear-btn"
              aria-label="Clear chat history"
              className="inline-flex h-7 w-7 items-center justify-center rounded-xs border border-[#3A2D22] bg-[#1C1611] text-[#B3A38E] transition-colors hover:border-[#E0492B] hover:text-[#E0492B]"
            >
              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      {/* Independently Scrollable Message Feed */}
      <div
        data-testid="rag-answer-output"
        className="my-3 min-h-0 flex-1 space-y-3 overflow-y-auto pr-1"
      >
        {ragHistory.length === 0 && !ragPendingQuestion ? (
          <div className="space-y-3 rounded-xs border border-[#3A2D22] bg-[#1C1611] p-4">
            <p className="text-xs leading-relaxed text-[#B3A38E]">
              {locale === "id"
                ? "Tanyakan apa saja tentang pengalaman, skripsi, project, atau keahlian Aprio. Aktifkan RAG MODE di kanan atas jika ingin melihat sumber chunks & skor retrieval-nya."
                : "Ask anything about Aprio's experience, thesis, projects, or skills. Switch to RAG MODE above anytime to inspect retrieved chunks and similarity scores."}
            </p>
            <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
              {templates.map((tpl) => (
                <button
                  key={tpl}
                  type="button"
                  onClick={() => triggerSubmit(tpl)}
                  className="rounded-xs border border-[#3A2D22] bg-[#14100C] px-3 py-2 text-left font-mono text-[11px] text-[#F3EAD9] transition-all duration-150 hover:border-[#EE7D26] hover:bg-[#261E17] hover:text-[#F3A01E] active:scale-[0.98]"
                >
                  {tpl}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <>
            {ragHistory.map((turn) => {
              const expanded = showSourcesId === turn.id;
              const renderedAnswer =
                displayMode === "natural"
                  ? cleanNaturalText(
                      turn.response.answer,
                      turn.response.naturalAnswer,
                    )
                  : turn.response.answer;

              return (
                <div key={turn.id} className="space-y-2">
                  <div className="ml-auto max-w-[85%] rounded-xs border border-[#EE7D26]/50 bg-[#261E17] px-3 py-2 font-mono text-xs text-[#F3EAD9]">
                    {turn.question}
                  </div>

                  <div className="rounded-xs border border-[#3A2D22] bg-[#1C1611] p-3">
                    {displayMode === "rag" && (
                      <div className="mb-1.5 flex flex-wrap items-center justify-between gap-2 font-mono text-[10px]">
                        <span className="font-bold text-[#34D399]">
                          {turn.response.mode === "gemini-rag"
                            ? `GEMINI RAG // ${turn.response.model.toUpperCase()}`
                            : "LOCAL RETRIEVAL // GROUNDED EXTRACT"}
                        </span>
                        <span className="tabular-nums text-[#B3A38E]">
                          {`retrieve ${turn.response.retrievalMs}ms${turn.response.generationMs ? ` · gen ${turn.response.generationMs}ms` : ""}`}
                        </span>
                      </div>
                    )}

                    <p className="whitespace-pre-line text-xs leading-relaxed text-[#F3EAD9]">
                      {renderedAnswer}
                    </p>

                    {displayMode === "rag" && (
                      <>
                        <button
                          type="button"
                          onClick={() =>
                            setShowSourcesId(expanded ? null : turn.id)
                          }
                          className="mt-2.5 inline-flex items-center gap-1 font-mono text-[10px] text-[#F3A01E] hover:underline"
                        >
                          {expanded ? (
                            <ChevronUp className="h-3 w-3" aria-hidden="true" />
                          ) : (
                            <ChevronDown className="h-3 w-3" aria-hidden="true" />
                          )}
                          <span>
                            {expanded
                              ? locale === "id"
                                ? "Sembunyikan Sumber Chunks"
                                : "Hide Retrieved Chunks"
                              : locale === "id"
                                ? `Lihat ${turn.response.chunks.length} Sumber Chunks`
                                : `Inspect ${turn.response.chunks.length} Retrieved Chunks`}
                          </span>
                        </button>

                        {expanded && (
                          <div className="mt-2 space-y-1.5 border-t border-[#3A2D22] pt-2">
                            {turn.response.chunks.map((chunk) => (
                              <div
                                key={chunk.chunkId}
                                className="rounded-xs border border-[#3A2D22] bg-[#14100C] p-2"
                              >
                                <div className="flex items-center justify-between font-mono text-[10px]">
                                  <span className="font-bold text-[#EE7D26]">
                                    {`[${chunk.chunkId}] ${chunk.source}`}
                                  </span>
                                  <span className="tabular-nums text-[#34D399]">
                                    {`score ${chunk.score.toFixed(2)}`}
                                  </span>
                                </div>
                                <p className="mt-0.5 line-clamp-2 text-[11px] text-[#B3A38E]">
                                  {chunk.text}
                                </p>
                              </div>
                            ))}
                          </div>
                        )}
                      </>
                    )}
                  </div>
                </div>
              );
            })}

            {ragPendingQuestion && (
              <div data-testid="rag-loading-state" className="space-y-2">
                <div className="ml-auto max-w-[85%] rounded-xs border border-[#EE7D26] bg-[#261E17] px-3 py-2 font-mono text-xs text-[#F3EAD9] shadow-[0_0_16px_rgba(238,125,38,0.2)]">
                  {ragPendingQuestion}
                </div>
                <div className="flex items-center justify-between gap-3 rounded-xs border border-[#EE7D26]/45 bg-[#1C1611] px-3 py-2.5 font-mono text-[11px] text-[#F3A01E]">
                  <div className="flex items-center gap-2">
                    <Loader2
                      className="h-3.5 w-3.5 animate-spin text-[#EE7D26]"
                      aria-hidden="true"
                    />
                    <span className="animate-pulse">
                      {displayMode === "rag"
                        ? locale === "id"
                          ? "Mencari chunks CV & merangkai jawaban..."
                          : "Retrieving CV chunks & synthesizing answer..."
                        : locale === "id"
                          ? "Sedang mengetik jawaban..."
                          : "Thinking..."}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={cancelRagQuery}
                    data-testid="rag-cancel-btn"
                    className="inline-flex items-center gap-1 rounded-xs border border-[#E0492B]/60 px-2 py-0.5 text-[10px] font-bold text-[#E0492B] transition-colors hover:bg-[#E0492B] hover:text-[#14100C]"
                  >
                    <Square className="h-2.5 w-2.5" aria-hidden="true" />
                    <span>STOP</span>
                  </button>
                </div>
              </div>
            )}
          </>
        )}

        {ragError && (
          <p className="rounded-xs border border-[#E0492B]/60 bg-[#E0492B]/10 p-2 font-mono text-[11px] text-[#E0492B]">
            {ragError}
          </p>
        )}
        <div ref={feedEndRef} />
      </div>

      {/* Permanently Pinned Chat Input Bar */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          triggerSubmit(query);
        }}
        className="flex shrink-0 gap-2 border-t border-[#3A2D22] pt-2.5"
      >
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          disabled={ragLoading}
          data-testid="rag-query-input"
          placeholder={
            locale === "id"
              ? "Tanya tentang CV, magang, skripsi, atau skill Aprio..."
              : "Ask about Aprio's CV, internships, thesis, or tech stack..."
          }
          className={cn(
            "min-w-0 flex-1 rounded-xs border bg-[#1C1611] px-3 py-2 font-mono text-xs text-[#F3EAD9] placeholder:text-[#B3A38E]/50 transition-all focus:border-[#EE7D26] focus:shadow-[0_0_12px_rgba(238,125,38,0.18)] focus:outline-none disabled:opacity-60",
            pulseSubmit ? "border-[#34D399]" : "border-[#3A2D22]",
          )}
        />
        <button
          type="submit"
          disabled={ragLoading || !query.trim()}
          data-testid="rag-run-btn"
          className={cn(
            "inline-flex min-h-9 items-center gap-1.5 rounded-xs bg-[#EE7D26] px-4 font-mono text-xs font-bold text-[#14100C] transition-all duration-150 hover:bg-[#F3A01E] hover:shadow-[0_0_14px_rgba(238,125,38,0.35)] active:scale-95 disabled:opacity-50",
            pulseSubmit && "scale-95 bg-[#F3A01E]",
          )}
        >
          {ragLoading ? (
            <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
          ) : (
            <Send className="h-3.5 w-3.5" aria-hidden="true" />
          )}
          <span>{locale === "id" ? "Tanya" : "Ask"}</span>
        </button>
      </form>
    </div>
  );
}
