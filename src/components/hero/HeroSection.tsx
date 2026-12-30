"use client";

import { FileText, Terminal } from "lucide-react";
import { LokiScrambleWord } from "@/components/hero/LokiScrambleWord";
import { TvaIdCard3D } from "@/components/hero/TvaIdCard3D";
import { usePortfolioPreferences } from "@/context/PortfolioPreferencesContext";
import { useTemPad } from "@/context/TemPadContext";
import { heroCopy } from "@/data/hero";
import { pickText } from "@/data/i18n";

export function HeroSection() {
  const { locale } = usePortfolioPreferences();
  const { openTemPad } = useTemPad();

  return (
    <section
      id="dossier"
      className="scroll-mt-20 border-b border-[#3A2D22] bg-[#14100C]"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-4 py-12 sm:px-6 lg:grid-cols-[1.2fr_0.8fr] lg:py-20">
        <div className="flex flex-col items-start">
          <div className="inline-flex items-center gap-2 border border-[#EE7D26]/45 bg-[#1C1611] px-3 py-1 font-mono text-[11px] tracking-[0.18em] text-[#EE7D26]">
            <span
              className="h-2 w-2 rounded-full bg-[#34D399]"
              aria-hidden="true"
            />
            <span>{pickText(heroCopy.eyebrow, locale)}</span>
          </div>

          <p className="mt-6 font-mono text-xs tracking-[0.22em] text-[#B3A38E]">
            {pickText(heroCopy.greetingPrefix, locale)}
          </p>

          <h1 className="mt-2 flex flex-col gap-1">
            <LokiScrambleWord />
            <span className="font-display text-3xl tracking-[0.08em] text-[#F3EAD9] sm:text-5xl">
              {pickText(heroCopy.roleHeadline, locale)}
            </span>
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-[#B3A38E] sm:text-lg">
            {pickText(heroCopy.summary, locale)}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => openTemPad("ai-lab", "cacnet")}
              data-testid="hero-launch-lab"
              className="inline-flex min-h-12 items-center gap-2 rounded-sm bg-[#EE7D26] px-5 font-mono text-xs font-bold tracking-wider text-[#14100C] transition-colors hover:bg-[#F3A01E]"
            >
              <Terminal className="h-4 w-4" aria-hidden="true" />
              <span>{pickText(heroCopy.ctaLab, locale)}</span>
            </button>

            <button
              type="button"
              onClick={() => openTemPad("dossier")}
              data-testid="hero-preview-cv"
              className="inline-flex min-h-12 items-center gap-2 rounded-sm border border-[#3A2D22] bg-[#1C1611] px-5 font-mono text-xs font-bold tracking-wider text-[#F3EAD9] transition-colors hover:border-[#EE7D26] hover:bg-[#261E17]"
            >
              <FileText className="h-4 w-4 text-[#EE7D26]" aria-hidden="true" />
              <span>{pickText(heroCopy.ctaCv, locale)}</span>
            </button>
          </div>

          <div className="mt-9 grid w-full max-w-xl grid-cols-3 gap-2 border-t border-[#3A2D22] pt-6 sm:gap-3">
            {heroCopy.stats.map((stat) => (
              <div
                key={stat.label.en}
                className="rounded-sm border border-[#3A2D22] bg-[#1C1611] p-2.5 sm:p-3"
              >
                <div className="flex flex-wrap items-baseline gap-x-1 font-display text-xl tracking-wider text-[#F3EAD9] tabular-nums sm:text-3xl">
                  <span className="text-[#EE7D26]">{stat.value}</span>
                  <span className="font-mono text-[9px] text-[#B3A38E] sm:text-[10px]">
                    {stat.unit}
                  </span>
                </div>
                <p className="mt-1 font-mono text-[9px] leading-snug tracking-wider text-[#B3A38E] sm:text-[10px]">
                  {pickText(stat.label, locale)}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="flex justify-center lg:justify-end">
          <TvaIdCard3D />
        </div>
      </div>
    </section>
  );
}
