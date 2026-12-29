"use client";

import { useEffect, useRef, useState } from "react";
import {
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from "framer-motion";
import {
  Award,
  Briefcase,
  ChevronLeft,
  ChevronRight,
  GraduationCap,
} from "lucide-react";
import {
  BRANCH_COLORS,
  SacredTimelineMonitor,
} from "@/components/timeline/SacredTimelineMonitor";
import { usePortfolioPreferences } from "@/context/PortfolioPreferencesContext";
import { pickText } from "@/data/i18n";
import { timelineCopy, timelineEntries } from "@/data/timeline";
import { cn } from "@/lib/utils";
import type { TimelineBranch } from "@/types/portfolio";

const SACRED_SPINE_ENTRIES = timelineEntries.filter((e) => e.isMainSpine);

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
  const prefersReducedMotion = useReducedMotion();

  const [activeFilter, setActiveFilter] = useState<"all" | TimelineBranch>(
    "all",
  );
  const [selectedId, setSelectedId] = useState<string>("infomedia-intern");
  const [isDesktop, setIsDesktop] = useState(false);

  const wrapperRef = useRef<HTMLElement>(null);

  const visibleEntries =
    activeFilter === "all"
      ? timelineEntries
      : timelineEntries.filter((e) => e.branch === activeFilter);

  const activeNode =
    visibleEntries.find((e) => e.id === selectedId) ??
    visibleEntries[visibleEntries.length - 1] ??
    timelineEntries[timelineEntries.length - 1];

  const activeIndex = visibleEntries.findIndex((e) => e.id === activeNode.id);

  // Constant desktop pinned height prevents scroll-jump to SEC-04 when switching filters
  const usePinnedScroll = isDesktop && !prefersReducedMotion;

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const sync = () => setIsDesktop(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  const { scrollYProgress } = useScroll({
    target: wrapperRef,
    offset: ["start start", "end end"],
  });

  // Pinned scroll glides ONLY through the 6 core Sacred Timeline nodes (Education + Work)
  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (document.documentElement.dataset.navBypass === "true") return;
    if (!usePinnedScroll || activeFilter === "awards-org") return;
    if (latest <= 0.015 || latest >= 0.99) return;
    const scrollPool =
      activeFilter === "all" ? SACRED_SPINE_ENTRIES : visibleEntries;
    if (scrollPool.length <= 1) return;
    const idx = Math.min(
      scrollPool.length - 1,
      Math.max(0, Math.round(latest * (scrollPool.length - 1))),
    );
    const nextNode = scrollPool[idx];
    if (nextNode && nextNode.id !== selectedId) {
      setSelectedId(nextNode.id);
    }
  });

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
      ref={wrapperRef}
      style={usePinnedScroll ? { height: "260vh" } : undefined}
      className="tva-pinned-wrapper relative scroll-mt-16 border-b border-[#3A2D22] bg-[#14100C]"
    >
      <div
        className={cn(
          "tva-pinned-stage flex flex-col justify-center",
          usePinnedScroll
            ? "sticky top-16 h-[calc(100dvh-4rem)] overflow-hidden"
            : "min-h-[calc(100dvh-4rem)] py-8",
        )}
      >
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-3 border-b border-[#3A2D22] pb-3">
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

          <p className="mb-2.5 font-mono text-[10px] tracking-wider text-[#B3A38E]">
            {pickText(timelineCopy.branchHint, locale)}
          </p>

          <SacredTimelineMonitor
            locale={locale}
            visibleEntries={visibleEntries}
            activeNode={activeNode}
            onSelectNode={setSelectedId}
          />

          {/* Fixed-Height Active Node Inspector Card (3 ATS Bullets, zero jitter) */}
          <article
            data-testid="timeline-inspector"
            className="mt-4 flex min-h-[235px] flex-col rounded-sm border border-[#3A2D22] bg-[#1C1611] p-5 lg:h-[245px]"
          >
            <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#3A2D22] pb-2.5">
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
                  className="mt-1 font-display text-2xl tracking-wide text-[#F3EAD9] sm:text-3xl"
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

            <ul className="mt-2.5 flex-1 space-y-1.5 overflow-y-auto text-[13px] leading-relaxed text-[#B3A38E]">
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
      </div>
    </section>
  );
}
