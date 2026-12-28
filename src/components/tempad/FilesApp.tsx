"use client";

import { useState } from "react";
import { ExternalLink, Lock, Search, Terminal } from "lucide-react";
import { usePortfolioPreferences } from "@/context/PortfolioPreferencesContext";
import { useTemPad, type AiLabDemoId } from "@/context/TemPadContext";
import { pickText } from "@/data/i18n";
import { projectArchiveItems } from "@/data/projects";
import { playTempadSfx } from "@/lib/audio/tempadSynthSfx";
import type { ProjectArchiveItem } from "@/types/portfolio";

function demoFor(item: ProjectArchiveItem): AiLabDemoId | null {
  if (item.demoType === "onnx-cacnet") return "cacnet";
  if (item.demoType === "mediapipe-sibi") return "sibi";
  if (item.demoType === "rag-simulator") return "rag";
  return null;
}

export function FilesApp() {
  const { locale, sfxEnabled } = usePortfolioPreferences();
  const { setActiveApp, setActiveDemo } = useTemPad();
  const [query, setQuery] = useState("");

  const q = query.trim().toLowerCase();
  const matches = projectArchiveItems.filter((item) => {
    if (!q) return true;
    return (
      item.fileCode.toLowerCase().includes(q) ||
      item.title.en.toLowerCase().includes(q) ||
      item.title.id.toLowerCase().includes(q) ||
      item.techStack.some((t) => t.toLowerCase().includes(q))
    );
  });

  return (
    <div data-testid="tempad-app-files" className="space-y-3">
      <div className="flex items-center gap-2 rounded-sm border border-[#3A2D22] bg-[#14100C] px-3 py-2 focus-within:border-[#EE7D26]">
        <Search className="h-4 w-4 text-[#EE7D26]" aria-hidden="true" />
        <label htmlFor="tempad-files-search" className="sr-only">
          Search project archive
        </label>
        <input
          id="tempad-files-search"
          type="text"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder={
            locale === "id"
              ? "Cari nama project atau tech stack..."
              : "Search project name or tech stack..."
          }
          className="w-full bg-transparent font-mono text-xs text-[#F3EAD9] placeholder-[#B3A38E]/60 focus:outline-none"
        />
      </div>

      {matches.length === 0 ? (
        <div className="rounded-sm border border-[#3A2D22] bg-[#14100C] p-6 text-center font-mono text-xs text-[#B3A38E]">
          {locale === "id"
            ? "Tidak ada project yang cocok. Coba kata kunci lain."
            : "No matching files found. Try another keyword."}
        </div>
      ) : (
        <div className="max-h-[300px] space-y-2 overflow-y-auto pr-1">
          {matches.map((item) => {
            const demoId = demoFor(item);
            return (
              <div
                key={item.id}
                className="flex flex-wrap items-center justify-between gap-2 rounded-sm border border-[#3A2D22] bg-[#14100C] px-3.5 py-2.5"
              >
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 font-mono text-[10px]">
                    <span className="font-bold text-[#EE7D26]">
                      {item.fileCode}
                    </span>
                    <span className="text-[#B3A38E]">
                      {item.techStack.slice(0, 3).join(" · ")}
                    </span>
                    {item.confidential && (
                      <Lock
                        className="h-3 w-3 text-[#E0492B]"
                        aria-label="Confidential"
                      />
                    )}
                  </div>
                  <p className="truncate font-mono text-xs font-bold text-[#F3EAD9]">
                    {pickText(item.title, locale)}
                  </p>
                </div>

                <div className="flex items-center gap-1.5">
                  {demoId && (
                    <button
                      type="button"
                      onClick={() => {
                        playTempadSfx("confirm", sfxEnabled);
                        setActiveDemo(demoId);
                        setActiveApp("ai-lab");
                      }}
                      className="inline-flex min-h-8 items-center gap-1 rounded-xs bg-[#EE7D26] px-2.5 font-mono text-[10px] font-bold text-[#14100C] hover:bg-[#F3A01E]"
                    >
                      <Terminal className="h-3 w-3" aria-hidden="true" />
                      <span>LAB</span>
                    </button>
                  )}
                  {item.repoUrl && (
                    <a
                      href={item.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex min-h-8 items-center gap-1 rounded-xs border border-[#3A2D22] px-2 font-mono text-[10px] text-[#F3EAD9] hover:border-[#EE7D26]"
                    >
                      <ExternalLink className="h-3 w-3 text-[#EE7D26]" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
