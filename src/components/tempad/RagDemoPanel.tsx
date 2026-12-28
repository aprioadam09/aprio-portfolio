"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp, Database, Loader2, Send } from "lucide-react";
import { usePortfolioPreferences } from "@/context/PortfolioPreferencesContext";
import type { RetrievedChunk } from "@/lib/ai/portfolioRagIndex";

interface RagApiResponse {
  answer: string;
  mode: "gemini-rag" | "extractive-fallback";
  model: string;
  totalChunks: number;
  retrievalMs: number;
  generationMs: number;
  chunks: RetrievedChunk[];
}

interface ChatTurn {
  id: string;
  question: string;
  response: RagApiResponse;
}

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

export function RagDemoPanel() {
  const { locale } = usePortfolioPreferences();
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [history, setHistory] = useState<ChatTurn[]>([]);
  const [showSourcesId, setShowSourcesId] = useState<string | null>(null);

  const askQuestion = async (rawQuestion: string) => {
    const q = rawQuestion.trim();
    if (!q || loading) return;

    setLoading(true);
    setError(null);
    setQuery("");

    try {
      const res = await fetch("/api/rag-chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: q, locale }),
      });
      if (!res.ok) throw new Error("RAG endpoint returned an error.");
      const data = (await res.json()) as RagApiResponse;
      const turnId = `${Date.now()}`;
      setHistory((prev) => [...prev, { id: turnId, question: q, response: data }]);
      setShowSourcesId(turnId);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Failed to reach RAG retrieval service.",
      );
    } finally {
      setLoading(false);
    }
  };

  const templates = TEMPLATE_QUESTIONS[locale];

  return (
    <div className="flex h-full min-h-[420px] flex-col gap-3 rounded-sm border border-[#3A2D22] bg-[#14100C] p-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#3A2D22] pb-2.5">
        <div>
          <p className="font-mono text-[10px] tracking-widest text-[#EE7D26]">
            {`LAB-03 // LIVE PORTFOLIO RAG (CV + PROJECTS + TIMELINE)`}
          </p>
          <h3 className="mt-0.5 font-display text-2xl text-[#F3EAD9]">
            {locale === "id" ? "Tanya Apa Saja Tentang Aprio" : "Ask Anything About Aprio"}
          </h3>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-xs border border-[#34D399]/40 bg-[#1C1611] px-2.5 py-1 font-mono text-[10px] text-[#34D399]">
          <Database className="h-3 w-3" aria-hidden="true" />
          <span>34 INDEXED CHUNKS</span>
        </span>
      </div>

      {/* Chat & Retrieval Feed */}
      <div
        data-testid="rag-answer-output"
        className="flex-1 space-y-3 overflow-y-auto pr-1"
      >
        {history.length === 0 ? (
          <div className="space-y-3 rounded-xs border border-[#3A2D22] bg-[#1C1611] p-4">
            <p className="text-xs leading-relaxed text-[#B3A38E]">
              {locale === "id"
                ? "Asisten RAG ini mengindeks seluruh CV, 13 pengalaman Sacred Timeline, 11 project, 32 tech stack, dan 6 sertifikat Aprio. Pilih pertanyaan cepat di bawah atau ketik pertanyaanmu sendiri."
                : "This RAG assistant indexes Aprio's full CV, 13 Sacred Timeline milestones, 11 projects, 32 tech tools, and 6 certificates. Pick a starter question below or ask anything."}
            </p>
            <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
              {templates.map((tpl) => (
                <button
                  key={tpl}
                  type="button"
                  onClick={() => void askQuestion(tpl)}
                  className="rounded-xs border border-[#3A2D22] bg-[#14100C] px-3 py-2 text-left font-mono text-[11px] text-[#F3EAD9] transition-colors hover:border-[#EE7D26] hover:text-[#F3A01E]"
                >
                  {tpl}
                </button>
              ))}
            </div>
          </div>
        ) : (
          history.map((turn) => {
            const expanded = showSourcesId === turn.id;
            return (
              <div key={turn.id} className="space-y-2">
                <div className="ml-auto max-w-[85%] rounded-xs border border-[#EE7D26]/50 bg-[#261E17] px-3 py-2 font-mono text-xs text-[#F3EAD9]">
                  {turn.question}
                </div>

                <div className="rounded-xs border border-[#34D399]/35 bg-[#1C1611] p-3">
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

                  <p className="whitespace-pre-line text-xs leading-relaxed text-[#F3EAD9]">
                    {turn.response.answer}
                  </p>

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
                </div>
              </div>
            );
          })
        )}

        {error && (
          <p className="rounded-xs border border-[#E0492B]/60 bg-[#E0492B]/10 p-2 font-mono text-[11px] text-[#E0492B]">
            {error}
          </p>
        )}
      </div>

      {/* Question Input Bar */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          void askQuestion(query);
        }}
        className="flex gap-2 border-t border-[#3A2D22] pt-2.5"
      >
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          disabled={loading}
          data-testid="rag-query-input"
          placeholder={
            locale === "id"
              ? "Tanya tentang CV, magang, skripsi, atau skill Aprio..."
              : "Ask about Aprio's CV, internships, thesis, or tech stack..."
          }
          className="min-w-0 flex-1 rounded-xs border border-[#3A2D22] bg-[#1C1611] px-3 py-2 font-mono text-xs text-[#F3EAD9] placeholder:text-[#B3A38E]/50 focus:border-[#EE7D26] focus:outline-none disabled:opacity-60"
        />
        <button
          type="submit"
          disabled={loading || !query.trim()}
          data-testid="rag-run-btn"
          className="inline-flex min-h-9 items-center gap-1.5 rounded-xs bg-[#EE7D26] px-4 font-mono text-xs font-bold text-[#14100C] hover:bg-[#F3A01E] disabled:opacity-50"
        >
          {loading ? (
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
