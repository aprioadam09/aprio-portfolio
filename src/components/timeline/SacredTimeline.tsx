"use client";

import { useState } from "react";
import { Award, Briefcase, GraduationCap } from "lucide-react";
import { usePortfolioPreferences } from "@/context/PortfolioPreferencesContext";
import { pickText } from "@/data/i18n";
import { timelineCopy, timelineEntries } from "@/data/timeline";
import { cn } from "@/lib/utils";
import type { TimelineBranch } from "@/types/portfolio";

const BRANCH_COLORS: Record<TimelineBranch, string> = {
  work: "#EE7D26",
  education: "#F3A01E",
  "awards-org": "#34D399",
};

function BranchIcon({ branch }: { branch: TimelineBranch }) {
  if (branch === "work") {
    return <Briefcase className="h-3.5 w-3.5" aria-hidden="true" />;
  }
  if (branch === "education") {
    return <GraduationCap className="h-3.5 w-3.5" aria-hidden="true" />;
  }
  return <Award className="h-3.5 w-3.5" aria-hidden="true" />;
}

export function SacredTimeline() {
  const { locale } = usePortfolioPreferences();
  const [activeFilter, setActiveFilter] = useState<"all" | TimelineBranch>(
    "all",
  );

  const visibleEntries =
    activeFilter === "all"
      ? timelineEntries
      : timelineEntries.filter((entry) => entry.branch === activeFilter);

  return (
    <section
      id="timeline"
      className="scroll-mt-20 border-b border-[#3A2D22] bg-[#14100C]"
    >
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#3A2D22] pb-4">
          <div className="flex items-center gap-3">
            <span className="bg-[#EE7D26] px-2 py-0.5 font-mono text-xs font-bold tracking-wider text-[#14100C]">
              {timelineCopy.sectionCode}
            </span>
            <h2 className="font-display text-3xl tracking-wider text-[#F3EAD9] sm:text-4xl">
              {pickText(timelineCopy.sectionTitle, locale)}
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Sacred Timeline branches"
            className="flex flex-wrap gap-1.5"
          >
            {timelineCopy.filters.map((tab) => {
              const selected = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  data-testid={`timeline-filter-${tab.id}`}
                  onClick={() => setActiveFilter(tab.id)}
                  className={cn(
                    "min-h-10 rounded-sm border px-3 font-mono text-[11px] font-bold tracking-wider transition-colors sm:min-h-9",
                    selected
                      ? "border-[#EE7D26] bg-[#EE7D26] text-[#14100C]"
                      : "border-[#3A2D22] bg-[#1C1611] text-[#B3A38E] hover:border-[#EE7D26]/60 hover:text-[#F3EAD9]",
                  )}
                >
                  {pickText(tab.label, locale)}
                </button>
              );
            })}
          </div>
        </div>

        {/* Sacred Timeline CRT spine + branching nodes */}
        <div className="relative mt-10 pl-7 sm:pl-10">
          {/* Glowing amber Sacred Timeline spine */}
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-2.5 w-[2px] bg-gradient-to-b from-[#EE7D26] via-[#F3A01E] to-[#8E320B] shadow-[0_0_12px_rgba(238,125,38,0.6)] sm:left-4"
          />

          <div className="space-y-6">
            {visibleEntries.map((entry) => {
              const accent = BRANCH_COLORS[entry.branch];
              return (
                <article
                  key={entry.id}
                  data-testid={`timeline-node-${entry.id}`}
                  className="relative rounded-sm border border-[#3A2D22] bg-[#1C1611] p-5 transition-colors hover:border-[#EE7D26]/65"
                >
                  {/* Branching connector + node dot */}
                  <span
                    aria-hidden="true"
                    style={{
                      backgroundColor: accent,
                      boxShadow: `0 0 10px ${accent}`,
                    }}
                    className="absolute top-6 -left-[23px] h-3 w-3 rounded-full border-2 border-[#14100C] sm:-left-[29px]"
                  />
                  <span
                    aria-hidden="true"
                    style={{ backgroundColor: accent }}
                    className="absolute top-[29px] -left-[12px] h-[2px] w-3 opacity-70 sm:-left-[18px] sm:w-4"
                  />

                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          style={{
                            borderColor: accent,
                            color: accent,
                          }}
                          className="inline-flex items-center gap-1 rounded-xs border bg-[#14100C] px-2 py-0.5 font-mono text-[10px] font-bold tracking-wider"
                        >
                          <BranchIcon branch={entry.branch} />
                          {pickText(
                            timelineCopy.branchBadges[entry.branch],
                            locale,
                          )}
                        </span>
                        <span className="font-mono text-xs text-[#B3A38E] tabular-nums">
                          {entry.period}
                        </span>
                      </div>

                      <h3 className="mt-2 font-display text-2xl tracking-wide text-[#F3EAD9]">
                        {entry.organization}
                      </h3>
                      <p className="font-mono text-xs text-[#EE7D26]">
                        {pickText(entry.role, locale)}
                        {entry.location ? ` · ${entry.location}` : ""}
                      </p>
                    </div>
                  </div>

                  <ul className="mt-3 space-y-1.5 text-sm leading-relaxed text-[#B3A38E]">
                    {entry.bullets.map((bullet, bIdx) => (
                      <li key={bIdx} className="flex items-start gap-2">
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#EE7D26]"
                          aria-hidden="true"
                        />
                        <span>{pickText(bullet, locale)}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
