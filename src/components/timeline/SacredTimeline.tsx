"use client";

import { useState } from "react";
import {
  Award,
  Briefcase,
  ChevronLeft,
  ChevronRight,
  GraduationCap,
} from "lucide-react";
import { usePortfolioPreferences } from "@/context/PortfolioPreferencesContext";
import { pickText } from "@/data/i18n";
import {
  timelineCopy,
  timelineEntries,
  type TimelineNodeCoord,
} from "@/data/timeline";
import { cn } from "@/lib/utils";
import type { TimelineBranch } from "@/types/portfolio";

const BRANCH_COLORS: Record<TimelineBranch, string> = {
  work: "#F3A01E",
  education: "#F3EAD9",
  "awards-org": "#34D399",
};

function BranchIcon({ branch }: { branch: TimelineBranch }) {
  if (branch === "work") return <Briefcase className="h-3.5 w-3.5" aria-hidden="true" />;
  if (branch === "education") return <GraduationCap className="h-3.5 w-3.5" aria-hidden="true" />;
  return <Award className="h-3.5 w-3.5" aria-hidden="true" />;
}

function buildBranchCurve(node: TimelineNodeCoord): string {
  if (node.branch === "education") return "";
  const midX = (node.anchorX + node.x) / 2;
  return `M ${node.anchorX} 110 C ${midX} 110, ${midX} ${node.y}, ${node.x} ${node.y}`;
}

export function SacredTimeline() {
  const { locale } = usePortfolioPreferences();
  const [activeFilter, setActiveFilter] = useState<"all" | TimelineBranch>("all");
  const [selectedId, setSelectedId] = useState<string>("infomedia-intern");

  const visibleEntries =
    activeFilter === "all"
      ? timelineEntries
      : timelineEntries.filter((e) => e.branch === activeFilter);

  const activeNode =
    visibleEntries.find((e) => e.id === selectedId) ??
    visibleEntries[visibleEntries.length - 1] ??
    timelineEntries[timelineEntries.length - 1];

  const activeIndex = visibleEntries.findIndex((e) => e.id === activeNode.id);

  const handleFilterChange = (nextFilter: "all" | TimelineBranch) => {
    setActiveFilter(nextFilter);
    const filtered =
      nextFilter === "all"
        ? timelineEntries
        : timelineEntries.filter((e) => e.branch === nextFilter);
    if (filtered.length > 0 && !filtered.some((e) => e.id === selectedId)) {
      setSelectedId(filtered[filtered.length - 1].id);
    }
  };

  const stepNode = (delta: number) => {
    if (visibleEntries.length === 0) return;
    const nextIdx =
      (activeIndex + delta + visibleEntries.length) % visibleEntries.length;
    setSelectedId(visibleEntries[nextIdx].id);
  };

  return (
    <section
      id="timeline"
      className="flex min-h-[calc(100dvh-4rem)] scroll-mt-16 flex-col justify-center border-b border-[#3A2D22] bg-[#14100C]"
    >
      <div className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-[#3A2D22] pb-3">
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
                  onClick={() => handleFilterChange(tab.id)}
                  className={cn(
                    "min-h-8 rounded-sm border px-2.5 font-mono text-[11px] font-bold tracking-wider transition-colors",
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

        {/* Authentic Loki Retro CRT Sacred Timeline Monitor */}
        <div className="rounded-[24px] border-[3px] border-[#5E4D3B] bg-[#191510] p-2.5 shadow-[0_18px_45px_rgba(0,0,0,0.65)] sm:rounded-[30px] sm:p-3.5">
          <div className="relative overflow-x-auto rounded-[18px] border border-[#3A2D22] bg-[#12100C] shadow-[inset_0_0_48px_rgba(0,0,0,0.9)] sm:rounded-[22px]">
            <svg
              viewBox="0 0 1000 220"
              className="h-[195px] w-full min-w-[680px] sm:h-[225px]"
              role="img"
              aria-label="Interactive Sacred Timeline CRT Monitor"
            >
              <defs>
                <filter id="tva-glow" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="2.6" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              {/* Subtle CRT oscilloscope horizontal grid */}
              {[55, 110, 165].map((gy) => (
                <line
                  key={gy}
                  x1="20"
                  y1={gy}
                  x2="980"
                  y2={gy}
                  stroke="#3A2D22"
                  strokeWidth="0.8"
                  strokeDasharray="4 6"
                  opacity="0.55"
                />
              ))}

              {/* Upper & Lower Crimson Redline Thresholds (Exact Loki Monitor motif) */}
              <line
                x1="20"
                y1="34"
                x2="980"
                y2="34"
                stroke="#E0492B"
                strokeWidth="2.4"
                opacity="0.88"
                filter="url(#tva-glow)"
              />
              <line
                x1="20"
                y1="186"
                x2="980"
                y2="186"
                stroke="#E0492B"
                strokeWidth="2.4"
                opacity="0.88"
                filter="url(#tva-glow)"
              />
              <text
                x="30"
                y="26"
                fill="#E0492B"
                fontFamily="var(--font-space-mono), monospace"
                fontSize="8.5"
                letterSpacing="1.6"
                opacity="0.85"
              >
                {pickText(timelineCopy.redlineLabel, locale)}
              </text>

              {/* Decorative ambient multiverse tendrils */}
              <path
                d="M 145 110 C 190 92, 235 76, 275 44 M 415 110 C 460 88, 515 62, 555 24 M 640 110 C 685 135, 730 162, 775 198 M 760 110 C 810 132, 855 154, 910 176"
                fill="none"
                stroke="#EE7D26"
                strokeWidth="1.3"
                opacity="0.32"
              />

              {/* Central Luminous White-Gold Sacred Timeline Spine */}
              <path
                d="M 20 112 C 130 104, 210 116, 320 109 C 430 102, 520 116, 650 108 C 770 101, 860 114, 980 108"
                fill="none"
                stroke="#F3A01E"
                strokeWidth="5"
                opacity="0.35"
                filter="url(#tva-glow)"
              />
              <path
                d="M 20 112 C 130 104, 210 116, 320 109 C 430 102, 520 116, 650 108 C 770 101, 860 114, 980 108"
                fill="none"
                stroke="#F3EAD9"
                strokeWidth="2.2"
                filter="url(#tva-glow)"
              />

              {/* Interactive Branch Curves & Clickable Milestone Nodes */}
              {timelineEntries.map((node) => {
                const isVisible = visibleEntries.some((v) => v.id === node.id);
                const isSelected = activeNode.id === node.id;
                const color = BRANCH_COLORS[node.branch];
                const curve = buildBranchCurve(node);
                const labelY =
                  node.branch === "work"
                    ? node.y - 13
                    : node.branch === "awards-org"
                      ? node.y + 18
                      : node.y + 22;

                return (
                  <g
                    key={node.id}
                    opacity={isVisible ? 1 : 0.18}
                    className="cursor-pointer"
                    onClick={() => isVisible && setSelectedId(node.id)}
                  >
                    {curve && (
                      <path
                        d={curve}
                        fill="none"
                        stroke={color}
                        strokeWidth={isSelected ? "3.2" : "2"}
                        filter={isSelected ? "url(#tva-glow)" : undefined}
                      />
                    )}

                    {isSelected && (
                      <circle
                        cx={node.x}
                        cy={node.y}
                        r="11"
                        fill="none"
                        stroke={color}
                        strokeWidth="1.6"
                        opacity="0.85"
                        className="pointer-events-none"
                      />
                    )}
                    <circle
                      cx={node.x}
                      cy={node.y}
                      r={isSelected ? "6.5" : "4.8"}
                      fill={isSelected ? "#F3EAD9" : color}
                      stroke="#12100C"
                      strokeWidth="1.8"
                      filter="url(#tva-glow)"
                      className="pointer-events-none"
                    />

                    {/* Larger transparent hit area on top for effortless clicking */}
                    <circle
                      cx={node.x}
                      cy={node.y}
                      r="18"
                      fill="transparent"
                      data-testid={`timeline-node-${node.id}`}
                    />

                    <text
                      x={node.x}
                      y={labelY}
                      textAnchor="middle"
                      fill={isSelected ? "#F3EAD9" : "#B3A38E"}
                      fontFamily="var(--font-space-mono), monospace"
                      fontSize={isSelected ? "10" : "8.8"}
                      fontWeight={isSelected ? "700" : "400"}
                    >
                      {node.shortLabel}
                    </text>
                  </g>
                );
              })}

              {/* Tiny CRT corner stamp (like TVA stamp on Loki monitor) */}
              <text
                x="965"
                y="206"
                textAnchor="end"
                fill="#EE7D26"
                fontFamily="var(--font-space-mono), monospace"
                fontSize="10"
                fontWeight="700"
                letterSpacing="2"
                opacity="0.85"
              >
                AAT
              </text>
            </svg>
          </div>
        </div>

        {/* Active Node Inspector Card (Fits in the exact same desktop screen) */}
        <article
          data-testid="timeline-inspector"
          className="mt-4 rounded-sm border border-[#3A2D22] bg-[#1C1611] p-5"
        >
          <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#3A2D22] pb-3">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span
                  style={{
                    borderColor: BRANCH_COLORS[activeNode.branch],
                    color: BRANCH_COLORS[activeNode.branch],
                  }}
                  className="inline-flex items-center gap-1 rounded-xs border bg-[#14100C] px-2 py-0.5 font-mono text-[10px] font-bold tracking-wider"
                >
                  <BranchIcon branch={activeNode.branch} />
                  {pickText(
                    timelineCopy.branchBadges[activeNode.branch],
                    locale,
                  )}
                </span>
                <span className="font-mono text-xs text-[#B3A38E] tabular-nums">
                  {activeNode.period}
                </span>
                {activeNode.location && (
                  <span className="font-mono text-xs text-[#B3A38E]">
                    · {activeNode.location}
                  </span>
                )}
              </div>

              <h3
                data-testid="timeline-inspector-org"
                className="mt-1.5 font-display text-2xl tracking-wide text-[#F3EAD9] sm:text-3xl"
              >
                {activeNode.organization}
              </h3>
              <p className="font-mono text-xs text-[#EE7D26]">
                {pickText(activeNode.role, locale)}
              </p>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => stepNode(-1)}
                data-testid="timeline-prev-btn"
                aria-label={pickText(timelineCopy.prevLabel, locale)}
                className="flex h-9 w-9 items-center justify-center rounded-sm border border-[#3A2D22] bg-[#14100C] text-[#F3EAD9] transition-colors hover:border-[#EE7D26]"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <span className="px-2 font-mono text-xs text-[#B3A38E] tabular-nums">
                {activeIndex + 1} / {visibleEntries.length}
              </span>
              <button
                type="button"
                onClick={() => stepNode(1)}
                data-testid="timeline-next-btn"
                aria-label={pickText(timelineCopy.nextLabel, locale)}
                className="flex h-9 w-9 items-center justify-center rounded-sm border border-[#3A2D22] bg-[#14100C] text-[#F3EAD9] transition-colors hover:border-[#EE7D26]"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <ul className="mt-3 space-y-1.5 text-sm leading-relaxed text-[#B3A38E]">
            {activeNode.bullets.map((bullet, bIdx) => (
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
      </div>
    </section>
  );
}
