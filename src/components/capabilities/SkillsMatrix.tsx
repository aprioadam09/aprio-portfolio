"use client";

import { useState } from "react";
import { ToolIcon } from "@/components/capabilities/ToolIcon";
import { usePortfolioPreferences } from "@/context/PortfolioPreferencesContext";
import { pickText } from "@/data/i18n";
import {
  capabilitiesCopy,
  languageSkills,
  skillGroups,
  softSkills,
} from "@/data/skills";
import { cn } from "@/lib/utils";

export function SkillsMatrix() {
  const { locale } = usePortfolioPreferences();
  const [activeGroup, setActiveGroup] = useState<string>("all");

  const visibleItems =
    activeGroup === "all"
      ? skillGroups.flatMap((g) => g.items)
      : (skillGroups.find((g) => g.groupId === activeGroup)?.items ?? []);

  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1.55fr_0.45fr]">
      <div className="rounded-sm border border-[#3A2D22] bg-[#1C1611] p-4">
        <div
          role="tablist"
          aria-label="Tech stack categories"
          className="flex flex-wrap gap-1.5 border-b border-[#3A2D22] pb-3"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeGroup === "all"}
            data-testid="skill-tab-all"
            onClick={() => setActiveGroup("all")}
            className={cn(
              "min-h-8 rounded-sm border px-2.5 font-mono text-[11px] font-bold tracking-wider transition-colors",
              activeGroup === "all"
                ? "border-[#EE7D26] bg-[#EE7D26] text-[#14100C]"
                : "border-[#3A2D22] bg-[#14100C] text-[#B3A38E] hover:border-[#EE7D26]/60 hover:text-[#F3EAD9]",
            )}
          >
            {pickText(capabilitiesCopy.allTab, locale)}
          </button>
          {skillGroups.map((group) => {
            const selected = activeGroup === group.groupId;
            return (
              <button
                key={group.groupId}
                type="button"
                role="tab"
                aria-selected={selected}
                data-testid={`skill-tab-${group.groupId}`}
                onClick={() => setActiveGroup(group.groupId)}
                className={cn(
                  "min-h-8 rounded-sm border px-2.5 font-mono text-[11px] font-bold tracking-wider transition-colors",
                  selected
                    ? "border-[#EE7D26] bg-[#EE7D26] text-[#14100C]"
                    : "border-[#3A2D22] bg-[#14100C] text-[#B3A38E] hover:border-[#EE7D26]/60 hover:text-[#F3EAD9]",
                )}
              >
                {pickText(group.label, locale)}
              </button>
            );
          })}
        </div>

        <div
          data-testid="skills-chip-grid"
          className="mt-3.5 flex flex-wrap gap-2"
        >
          {visibleItems.map((item) => (
            <div
              key={item.name}
              className="group inline-flex items-center gap-2 rounded-sm border border-[#3A2D22] bg-[#14100C] px-2.5 py-1.5 text-[#F3EAD9] transition-colors hover:border-[#EE7D26] hover:bg-[#261E17]"
            >
              <ToolIcon
                iconKey={item.iconKey}
                className="h-5 w-5 shrink-0 text-[#F3EAD9] transition-colors group-hover:text-[#EE7D26]"
              />
              <span className="whitespace-nowrap font-mono text-[11px] text-[#F3EAD9]">
                {item.name}
              </span>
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
