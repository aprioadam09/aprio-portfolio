"use client";

import { AatLogo } from "@/components/brand/AatLogo";
import { usePortfolioPreferences } from "@/context/PortfolioPreferencesContext";
import { pickText, shellCopy } from "@/data/i18n";

export function ShellFooter() {
  const { locale } = usePortfolioPreferences();

  return (
    <footer className="border-t border-[#3A2D22] bg-[#1C1611]">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 py-8 sm:flex-row sm:items-center sm:px-6">
        <div className="flex items-center gap-4">
          <AatLogo variant="badge" className="h-10 w-auto shrink-0" />
          <div className="max-w-lg space-y-1">
            <p className="font-mono text-xs font-bold tracking-wider text-[#F3A01E]">
              {pickText(shellCopy.footerQuote, locale)}
            </p>
            <p className="text-xs leading-relaxed text-[#B3A38E]">
              {pickText(shellCopy.footerDisclaimer, locale)}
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
