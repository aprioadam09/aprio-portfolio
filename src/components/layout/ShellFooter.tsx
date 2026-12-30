"use client";

import { AatLogo } from "@/components/brand/AatLogo";
import { usePortfolioPreferences } from "@/context/PortfolioPreferencesContext";
import { pickText, shellCopy } from "@/data/i18n";

export function ShellFooter() {
  const { locale } = usePortfolioPreferences();

  return (
    <footer className="border-t border-[#3A2D22] bg-[#1C1611]">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 pt-8 pb-24 sm:flex-row sm:items-center sm:px-6 sm:pb-8">
        <div className="flex items-center gap-4">
          <AatLogo variant="badge" className="h-10 w-auto shrink-0" />
          <div className="max-w-2xl space-y-1">
            <p className="font-mono text-xs font-bold tracking-wider text-[#F3A01E]">
              {pickText(shellCopy.footerQuote, locale)}
            </p>
            <p className="text-xs leading-relaxed text-[#B3A38E]">
              {locale === "id"
                ? "Terinspirasi dari estetika retro-futuristik TVA di serial Loki. Dibangun oleh "
                : "Inspired by the retro-futuristic TVA aesthetic of Marvel's Loki series. Built by "}
              <span className="whitespace-nowrap font-medium text-[#F3EAD9]">
                Aprio Adam Triansyah
              </span>
              .
            </p>
          </div>
        </div>
        <span className="font-mono text-xs tracking-widest text-[#B3A38E] tabular-nums">
          616-004116-015236
        </span>
      </div>
    </footer>
  );
}
