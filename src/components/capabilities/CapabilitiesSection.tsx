"use client";

import { GithubHeatmap } from "@/components/capabilities/GithubHeatmap";
import { SkillsMatrix } from "@/components/capabilities/SkillsMatrix";
import { usePortfolioPreferences } from "@/context/PortfolioPreferencesContext";
import { pickText } from "@/data/i18n";
import { capabilitiesCopy } from "@/data/skills";

export function CapabilitiesSection() {
  const { locale } = usePortfolioPreferences();

  return (
    <section
      id="capabilities"
      className="flex min-h-[calc(100dvh-4rem)] scroll-mt-16 flex-col justify-center border-b border-[#3A2D22] bg-[#14100C]"
    >
      <div className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6">
        <div className="mb-5 flex items-center gap-3 border-b border-[#3A2D22] pb-3">
          <span className="bg-[#EE7D26] px-2 py-0.5 font-mono text-xs font-bold tracking-wider text-[#14100C]">
            {capabilitiesCopy.sectionCode}
          </span>
          <h2 className="font-display text-3xl tracking-wider text-[#F3EAD9] sm:text-4xl">
            {pickText(capabilitiesCopy.sectionTitle, locale)}
          </h2>
        </div>

        <div className="space-y-4">
          <SkillsMatrix />
          <GithubHeatmap />
        </div>
      </div>
    </section>
  );
}
