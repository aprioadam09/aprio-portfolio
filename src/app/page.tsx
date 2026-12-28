"use client";

import { CapabilitiesSection } from "@/components/capabilities/CapabilitiesSection";
import { HeroSection } from "@/components/hero/HeroSection";
import { SacredTimeline } from "@/components/timeline/SacredTimeline";
import { usePortfolioPreferences } from "@/context/PortfolioPreferencesContext";
import { pickText, shellCopy } from "@/data/i18n";

const REMAINING_SECTIONS = ["archives", "contact"] as const;

export default function HomePage() {
  const { locale } = usePortfolioPreferences();

  return (
    <div>
      <HeroSection />
      <CapabilitiesSection />
      <SacredTimeline />
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-12 sm:px-6">
        {REMAINING_SECTIONS.map((key) => {
          const section = shellCopy.sections[key];
          return (
            <section
              key={key}
              id={key}
              className="scroll-mt-20 rounded-sm border border-[#3A2D22] bg-[#1C1611] p-6 sm:p-8"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#3A2D22] pb-4">
                <div className="flex items-center gap-3">
                  <span className="bg-[#EE7D26] px-2 py-0.5 font-mono text-xs font-bold tracking-wider text-[#14100C]">
                    {section.code}
                  </span>
                  <h2 className="font-display text-3xl tracking-wider text-[#F3EAD9] sm:text-4xl">
                    {pickText(section.title, locale)}
                  </h2>
                </div>
                <span className="border border-[#3A2D22] bg-[#14100C] px-2.5 py-1 font-mono text-xs text-[#B3A38E]">
                  {section.milestone} · {pickText(shellCopy.m1SlotStatus, locale)}
                </span>
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
