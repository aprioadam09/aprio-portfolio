"use client";

import { useState } from "react";
import { LayoutGrid, Play } from "lucide-react";
import { useReducedMotion } from "framer-motion";
import { ToolIcon } from "@/components/capabilities/ToolIcon";
import { usePortfolioPreferences } from "@/context/PortfolioPreferencesContext";
import { pickText } from "@/data/i18n";
import {
  capabilitiesCopy,
  languageSkills,
  marqueeTracks,
  softSkills,
} from "@/data/skills";
import { cn } from "@/lib/utils";

export function SkillsMatrix() {
  const { locale } = usePortfolioPreferences();
  const prefersReducedMotion = useReducedMotion();
  const [manualStaticGrid, setManualStaticGrid] = useState(false);

  const isStaticGrid = manualStaticGrid || Boolean(prefersReducedMotion);
  const totalTools = marqueeTracks.reduce((sum, t) => sum + t.items.length, 0);

  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1.6fr_0.4fr]">
      <div className="overflow-hidden rounded-sm border border-[#3A2D22] bg-[#1C1611] p-4">
        <div className="mb-3 flex items-center justify-between gap-2 border-b border-[#3A2D22] pb-2.5">
          <div className="flex min-w-0 items-center gap-2 font-mono text-[10px] tracking-[0.12em] text-[#B3A38E] sm:text-[11px] sm:tracking-[0.14em]">
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#34D399]" />
            <span className="truncate">
              <span className="sm:hidden">{`${totalTools} TOOLS // 3 TRACKS`}</span>
              <span className="hidden sm:inline">{`${totalTools} VERIFIED TOOLS // 3 TRACKS`}</span>
            </span>
          </div>

          <button
            type="button"
            data-testid="skills-marquee-toggle"
            aria-pressed={isStaticGrid}
            onClick={() => setManualStaticGrid((prev) => !prev)}
            className="inline-flex min-h-8 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-sm border border-[#3A2D22] bg-[#14100C] px-2.5 font-mono text-[10px] font-bold tracking-wider text-[#F3EAD9] transition-colors hover:border-[#EE7D26] hover:text-[#EE7D26]"
          >
            {isStaticGrid ? (
              <>
                <Play className="h-3 w-3 text-[#EE7D26]" aria-hidden="true" />
                <span>{pickText(capabilitiesCopy.gridMode, locale)}</span>
              </>
            ) : (
              <>
                <LayoutGrid
                  className="h-3 w-3 text-[#EE7D26]"
                  aria-hidden="true"
                />
                <span>{pickText(capabilitiesCopy.marqueeMode, locale)}</span>
              </>
            )}
          </button>
        </div>

        <div
          data-testid="skills-tracks-container"
          data-mode={isStaticGrid ? "grid" : "marquee"}
          className="space-y-3"
        >
          {marqueeTracks.map((track) => (
            <div
              key={track.id}
              data-testid={`skill-track-${track.id}`}
              className="space-y-1.5"
            >
              <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.16em]">
                <span className="text-[#EE7D26]">
                  {`${track.code} // ${pickText(track.label, locale)}`}
                </span>
                {!isStaticGrid && (
                  <span className="text-[#B3A38E]/70">
                    {track.direction === "left" ? "<<<" : ">>>"}
                  </span>
                )}
              </div>

              {isStaticGrid ? (
                <div className="tva-slim-scroll flex flex-nowrap gap-1.5 overflow-x-auto pb-1">
                  {track.items.map((item) => (
                    <div
                      key={item.name}
                      className="group inline-flex shrink-0 items-center gap-1.5 rounded-sm border border-[#3A2D22] bg-[#14100C] px-2.5 py-1.5 text-[#F3EAD9] transition-colors hover:border-[#EE7D26] hover:bg-[#261E17]"
                    >
                      <ToolIcon
                        iconKey={item.iconKey}
                        className="h-4 w-4 shrink-0 text-[#F3A01E] transition-colors group-hover:text-[#EE7D26]"
                      />
                      <span className="whitespace-nowrap font-mono text-[11px] text-[#F3EAD9]">
                        {item.name}
                      </span>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="tva-marquee-row tva-marquee-mask overflow-hidden py-0.5">
                  <div
                    className={cn(
                      "flex w-max",
                      track.direction === "left"
                        ? "tva-marquee-left"
                        : "tva-marquee-right",
                    )}
                  >
                    {[0, 1].map((copyIdx) => (
                      <div
                        key={copyIdx}
                        aria-hidden={copyIdx === 1 ? "true" : undefined}
                        className="flex shrink-0 gap-2 pr-2"
                      >
                        {track.items.map((item) => (
                          <div
                            key={`${track.id}-${copyIdx}-${item.name}`}
                            className="group inline-flex shrink-0 items-center gap-2 rounded-sm border border-[#3A2D22] bg-[#14100C] px-3 py-1.5 text-[#F3EAD9] transition-colors duration-200 hover:border-[#EE7D26] hover:bg-[#261E17] hover:shadow-[0_0_12px_rgba(238,125,38,0.2)]"
                          >
                            <ToolIcon
                              iconKey={item.iconKey}
                              className="h-4 w-4 shrink-0 text-[#F3A01E] transition-colors group-hover:text-[#EE7D26]"
                            />
                            <span className="whitespace-nowrap font-mono text-[11px] text-[#F3EAD9]">
                              {item.name}
                            </span>
                          </div>
                        ))}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="flex flex-col justify-between gap-4 rounded-sm border border-[#3A2D22] bg-[#1C1611] p-4">
        <div>
          <h3 className="font-mono text-[11px] font-bold tracking-[0.16em] text-[#EE7D26]">
            {pickText(capabilitiesCopy.softSkillsTitle, locale)}
          </h3>
          <div className="mt-2.5 flex flex-wrap gap-1.5">
            {softSkills.map((trait) => (
              <span
                key={trait.en}
                className="rounded-sm border border-[#3A2D22] bg-[#14100C] px-2.5 py-1 font-mono text-[11px] text-[#F3EAD9]"
              >
                {pickText(trait, locale)}
              </span>
            ))}
          </div>
        </div>

        <div className="border-t border-[#3A2D22] pt-3">
          <h3 className="font-mono text-[11px] font-bold tracking-[0.16em] text-[#EE7D26]">
            {pickText(capabilitiesCopy.languagesTitle, locale)}
          </h3>
          <div className="mt-2 space-y-1.5">
            {languageSkills.map((lang) => (
              <div
                key={lang.name.en}
                className="flex items-center justify-between font-mono text-xs"
              >
                <span className="text-[#F3EAD9]">
                  {pickText(lang.name, locale)}
                </span>
                <span className="text-[#B3A38E]">
                  {pickText(lang.level, locale)}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
