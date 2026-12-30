"use client";

import { useState, type FormEvent } from "react";
import { Send, Terminal } from "lucide-react";
import { usePortfolioPreferences } from "@/context/PortfolioPreferencesContext";
import { playTempadSfx } from "@/lib/audio/tempadSynthSfx";
import { executeTempadCommand } from "@/lib/cli/tempadCliParser";
import { cn } from "@/lib/utils";

const QUICK_COUNTRIES = ["Indonesia", "Japan", "Germany", "Singapore"];

export function SocketLabPanel() {
  const { locale, sfxEnabled } = usePortfolioPreferences();
  const [country, setCountry] = useState("Indonesia");
  const [detailMode, setDetailMode] = useState(false);
  const [lines, setLines] = useState<string[]>(() =>
    executeTempadCommand("socket Indonesia").lines,
  );

  const runQuery = (target: string, isDetail: boolean) => {
    const clean = target.trim();
    if (!clean) return;
    const cmd = isDetail ? `socket ${clean} detail` : `socket ${clean}`;
    const res = executeTempadCommand(cmd);
    if (res.sfx) playTempadSfx(res.sfx, sfxEnabled);
    setLines(res.lines);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    runQuery(country, detailMode);
  };

  return (
    <div
      data-testid="socket-lab-panel"
      className="flex h-full min-h-0 flex-col gap-3 font-mono text-xs"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-sm border border-[#3A2D22] bg-[#14100C] px-3.5 py-2.5">
        <div>
          <p className="text-[10px] tracking-widest text-[#EE7D26]">
            LAB-05 // PYTHON TCP SOCKET (127.0.0.1:8080 · 195 COUNTRIES)
          </p>
          <p className="mt-0.5 font-sans text-xs text-[#B3A38E]">
            {locale === "id"
              ? "Simulasi protokol server.py (pilihan|tipe_data|negara) menggunakan dataset world-data-2023.csv."
              : "Simulates the server.py TCP framing protocol (pilihan|tipe_data|negara) backed by world-data-2023.csv."}
          </p>
        </div>

        <div className="inline-flex rounded-xs border border-[#3A2D22] bg-[#1C1611] p-0.5 text-[10px]">
          <button
            type="button"
            onClick={() => {
              setDetailMode(false);
              runQuery(country, false);
            }}
            className={cn(
              "rounded-xs px-2.5 py-1 font-bold transition-colors",
              !detailMode
                ? "bg-[#EE7D26] text-[#14100C]"
                : "text-[#B3A38E] hover:text-[#F3EAD9]",
            )}
          >
            GENERAL
          </button>
          <button
            type="button"
            onClick={() => {
              setDetailMode(true);
              runQuery(country, true);
            }}
            className={cn(
              "rounded-xs px-2.5 py-1 font-bold transition-colors",
              detailMode
                ? "bg-[#EE7D26] text-[#14100C]"
                : "text-[#B3A38E] hover:text-[#F3EAD9]",
            )}
          >
            DETAILS
          </button>
        </div>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {QUICK_COUNTRIES.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => {
              setCountry(c);
              runQuery(c, detailMode);
            }}
            className="rounded-xs border border-[#3A2D22] bg-[#14100C] px-2.5 py-1 text-[11px] text-[#B3A38E] hover:border-[#EE7D26] hover:text-[#F3EAD9]"
          >
            {c}
          </button>
        ))}
      </div>

      <div
        data-testid="socket-lab-output"
        className="min-h-[200px] flex-1 overflow-y-auto rounded-sm border border-[#3A2D22] bg-[#110D0A] p-3.5 text-[11px] leading-relaxed text-[#F3EAD9]"
      >
        <div className="mb-2 flex items-center gap-1.5 text-[10px] text-[#34D399]">
          <Terminal className="h-3.5 w-3.5" aria-hidden="true" />
          <span>TCP STREAM OUTPUT</span>
        </div>
        {lines.map((line, i) => (
          <p key={i} className="break-words whitespace-pre-wrap">
            {line}
          </p>
        ))}
      </div>

      <form onSubmit={handleSubmit} className="flex shrink-0 items-center gap-2">
        <input
          type="text"
          value={country}
          onChange={(e) => setCountry(e.target.value)}
          data-testid="socket-lab-input"
          placeholder={
            locale === "id"
              ? "Ketik nama negara (mis. Indonesia, France)..."
              : "Type a country name (e.g. Indonesia, France)..."
          }
          className="min-w-0 flex-1 rounded-sm border border-[#3A2D22] bg-[#14100C] px-3 py-2 text-xs text-[#F3EAD9] placeholder:text-[#B3A38E]/60 focus:border-[#EE7D26] focus:outline-none"
        />
        <button
          type="submit"
          data-testid="socket-lab-run"
          className="inline-flex min-h-9 shrink-0 items-center gap-1.5 rounded-sm bg-[#EE7D26] px-4 font-bold tracking-wider text-[#14100C] hover:bg-[#F3A01E]"
        >
          <Send className="h-3.5 w-3.5" aria-hidden="true" />
          <span>QUERY</span>
        </button>
      </form>
    </div>
  );
}
