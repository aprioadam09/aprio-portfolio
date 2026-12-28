"use client";

import { ToolIcon } from "@/components/capabilities/ToolIcon";
import { usePortfolioPreferences } from "@/context/PortfolioPreferencesContext";
import { pickText } from "@/data/i18n";
import {
  capabilitiesCopy,
  languageSkills,
  skillGroups,
  softSkills,
} from "@/data/skills";

export function SkillsMatrix() {
  const { locale } = usePortfolioPreferences();

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {skillGroups.map((group) => (
          <div
            key={group.groupId}
            data-testid={`skill-group-${group.groupId}`}
            className="rounded-sm border border-[#3A2D22] bg-[#1C1611] p-5"
          >
            <h3 className="font-mono text-xs font-bold tracking-[0.16em] text-[#EE7D26]">
              {pickText(group.label, locale)}
            </h3>

            <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
              {group.items.map((item) => (
                <div
                  key={item.name}
                  className="group flex items-center gap-2.5 rounded-sm border border-[#3A2D22] bg-[#14100C] px-3 py-2.5 text-[#F3EAD9] transition-colors hover:border-[#EE7D26] hover:bg-[#261E17] hover:text-[#EE7D26]"
                >
                  <ToolIcon
                    iconKey={item.iconKey}
                    className="h-6 w-6 shrink-0 text-[#F3EAD9] transition-colors group-hover:text-[#EE7D26]"
                  />
                  <span className="truncate font-mono text-[11px] text-[#F3EAD9] group-hover:text-[#F3EAD9]">
                    {item.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-4 rounded-sm border border-[#3A2D22] bg-[#1C1611] p-5 md:grid-cols-[1.4fr_0.6fr]">
        <div>
          <h3 className="font-mono text-xs font-bold tracking-[0.16em] text-[#EE7D26]">
            {pickText(capabilitiesCopy.softSkillsTitle, locale)}
          </h3>
          <div className="mt-3 flex flex-wrap gap-2">
            {softSkills.map((trait) => (
              <span
                key={trait.en}
                className="rounded-sm border border-[#3A2D22] bg-[#14100C] px-3 py-1.5 font-mono text-xs text-[#F3EAD9]"
              >
                {pickText(trait, locale)}
              </span>
            ))}
          </div>
        </div>

        <div className="border-t border-[#3A2D22] pt-4 md:border-t-0 md:border-l md:pt-0 md:pl-5">
          <h3 className="font-mono text-xs font-bold tracking-[0.16em] text-[#EE7D26]">
            {pickText(capabilitiesCopy.languagesTitle, locale)}
          </h3>
          <div className="mt-3 space-y-2">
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
