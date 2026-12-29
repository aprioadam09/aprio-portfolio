"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { ArrowUpDown, ChevronLeft, ChevronRight, FolderOpen } from "lucide-react";
import { AllProjectsModal } from "@/components/archive/AllProjectsModal";
import { CaseStudyModal } from "@/components/archive/CaseStudyModal";
import { PacmanGameModal } from "@/components/archive/PacmanGameModal";
import { ProjectShowcaseCard } from "@/components/archive/ProjectShowcaseCard";
import { usePortfolioPreferences } from "@/context/PortfolioPreferencesContext";
import { useTemPad, type AiLabDemoId } from "@/context/TemPadContext";
import { pickText } from "@/data/i18n";
import { archiveCopy, projectArchiveItems } from "@/data/projects";
import { cn } from "@/lib/utils";
import type {
  ProjectArchiveItem,
  ProjectCategory,
  ProjectSortMode,
} from "@/types/portfolio";

function getDemoId(project: ProjectArchiveItem): AiLabDemoId | null {
  if (project.demoType === "onnx-cacnet") return "cacnet";
  if (project.demoType === "mediapipe-sibi") return "sibi";
  if (project.demoType === "rag-simulator") return "rag";
  return null;
}

function hasInteractiveDemo(project: ProjectArchiveItem): boolean {
  return (
    Boolean(getDemoId(project)) ||
    project.demoType === "playable-pacman" ||
    project.demoType === "terminal-socket"
  );
}

function padTwo(n: number): string {
  return String(n).padStart(2, "0");
}

export function ProjectArchive() {
  const { locale } = usePortfolioPreferences();
  const { openTemPad } = useTemPad();
  const prefersReducedMotion = useReducedMotion();

  const [activeCategory, setActiveCategory] = useState<"all" | ProjectCategory>(
    "all",
  );
  const [sortMode, setSortMode] = useState<ProjectSortMode>("featured");
  const [selectedProject, setSelectedProject] =
    useState<ProjectArchiveItem | null>(null);
  const [pacmanOpen, setPacmanOpen] = useState(false);
  const [directoryOpen, setDirectoryOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isDesktop, setIsDesktop] = useState(false);
  const [maxTranslate, setMaxTranslate] = useState(0);

  const wrapperRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLOListElement>(null);

  const filteredItems =
    activeCategory === "all"
      ? projectArchiveItems
      : projectArchiveItems.filter((item) => item.category === activeCategory);

  const visibleItems =
    sortMode === "featured"
      ? filteredItems
      : [...filteredItems].sort((a, b) =>
          sortMode === "newest"
            ? b.sortDate.localeCompare(a.sortDate)
            : pickText(a.title, locale).localeCompare(
                pickText(b.title, locale),
              ),
        );

  const usePinnedScroll =
    isDesktop && !prefersReducedMotion && visibleItems.length > 1;

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const sync = () => setIsDesktop(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const measure = () => {
      if (!viewportRef.current || !trackRef.current) return;
      const overflow = Math.max(
        0,
        trackRef.current.scrollWidth - viewportRef.current.clientWidth,
      );
      setMaxTranslate(overflow);
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (viewportRef.current) ro.observe(viewportRef.current);
    if (trackRef.current) ro.observe(trackRef.current);
    return () => ro.disconnect();
  }, [visibleItems.length, isDesktop]);

  const { scrollYProgress } = useScroll({
    target: wrapperRef,
    offset: ["start start", "end end"],
  });

  const trackX = useTransform(scrollYProgress, [0, 1], [0, -maxTranslate]);

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (!usePinnedScroll || visibleItems.length <= 1) return;
    const idx = Math.min(
      visibleItems.length - 1,
      Math.max(0, Math.round(latest * (visibleItems.length - 1))),
    );
    setActiveIndex(idx);
  });

  const resetTrackPosition = () => {
    setActiveIndex(0);
    if (usePinnedScroll && wrapperRef.current) {
      const top =
        wrapperRef.current.getBoundingClientRect().top + window.scrollY - 64;
      window.scrollTo({ top: Math.max(0, top), behavior: "instant" });
    } else if (viewportRef.current) {
      viewportRef.current.scrollTo({ left: 0, behavior: "smooth" });
    }
  };

  const handleCategoryChange = (cat: "all" | ProjectCategory) => {
    setActiveCategory(cat);
    resetTrackPosition();
  };

  const handleSortChange = (mode: ProjectSortMode) => {
    setSortMode(mode);
    resetTrackPosition();
  };

  // Adaptive touchpad left/right horizontal scroll translated smoothly into pinned track glide
  const handleAdaptiveWheel = (event: React.WheelEvent<HTMLDivElement>) => {
    if (!usePinnedScroll) return;
    if (Math.abs(event.deltaX) > Math.abs(event.deltaY) && Math.abs(event.deltaX) > 2) {
      window.scrollBy({ top: event.deltaX * 1.25, behavior: "instant" });
    }
  };

  const jumpToIndex = (targetIdx: number) => {
    const clamped = Math.max(0, Math.min(visibleItems.length - 1, targetIdx));
    setActiveIndex(clamped);

    if (usePinnedScroll && wrapperRef.current) {
      const rect = wrapperRef.current.getBoundingClientRect();
      const top = rect.top + window.scrollY;
      const scrollable = Math.max(
        1,
        wrapperRef.current.offsetHeight - window.innerHeight,
      );
      const ratio =
        visibleItems.length > 1 ? clamped / (visibleItems.length - 1) : 0;
      window.scrollTo({ top: top + ratio * scrollable, behavior: "smooth" });
    } else if (viewportRef.current) {
      const card = viewportRef.current.querySelectorAll("li")[clamped];
      card?.scrollIntoView({
        behavior: "smooth",
        inline: "start",
        block: "nearest",
      });
    }
  };

  const handleLaunchDemo = (project: ProjectArchiveItem) => {
    const demoId = getDemoId(project);
    if (demoId) {
      openTemPad("ai-lab", demoId);
      return;
    }
    if (project.demoType === "playable-pacman") {
      setPacmanOpen(true);
      return;
    }
    if (project.demoType === "terminal-socket") {
      openTemPad("terminal", undefined, "socket Indonesia");
    }
  };

  // Keep constant pinned height on desktop so switching categories never jumps to SEC-05
  const wrapperHeight = usePinnedScroll
    ? `${Math.max(220, visibleItems.length * 62)}vh`
    : undefined;

  return (
    <section
      id="archives"
      ref={wrapperRef}
      style={wrapperHeight ? { height: wrapperHeight } : undefined}
      className="relative scroll-mt-16 border-b border-[#3A2D22] bg-[#14100C]"
    >
      <div
        onWheel={handleAdaptiveWheel}
        className={cn(
          "flex flex-col justify-center",
          usePinnedScroll
            ? "sticky top-16 h-[calc(100dvh-4rem)] overflow-hidden"
            : "min-h-[calc(100dvh-4rem)] py-12",
        )}
      >
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-[#3A2D22] pb-3">
            <div className="flex items-center gap-3">
              <span className="bg-[#EE7D26] px-2 py-0.5 font-mono text-xs font-bold tracking-wider text-[#14100C]">
                {archiveCopy.sectionCode}
              </span>
              <h2 className="font-display text-3xl tracking-wider text-[#F3EAD9] sm:text-4xl">
                {pickText(archiveCopy.sectionTitle, locale)}
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <span
                data-testid="archive-track-counter"
                className="rounded-sm border border-[#3A2D22] bg-[#1C1611] px-2.5 py-1 font-mono text-xs font-bold tabular-nums text-[#F3A01E]"
              >
                {padTwo(activeIndex + 1)} / {padTwo(visibleItems.length)}
              </span>

              <div className="inline-flex items-center gap-1">
                <button
                  type="button"
                  aria-label="Previous project"
                  data-testid="archive-prev-btn"
                  disabled={activeIndex === 0}
                  onClick={() => jumpToIndex(activeIndex - 1)}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-sm border border-[#3A2D22] bg-[#1C1611] text-[#F3EAD9] transition-colors hover:border-[#EE7D26] disabled:opacity-40"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  aria-label="Next project"
                  data-testid="archive-next-btn"
                  disabled={activeIndex >= visibleItems.length - 1}
                  onClick={() => jumpToIndex(activeIndex + 1)}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-sm border border-[#3A2D22] bg-[#1C1611] text-[#F3EAD9] transition-colors hover:border-[#EE7D26] disabled:opacity-40"
                >
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <button
                type="button"
                data-testid="all-projects-btn"
                onClick={() => setDirectoryOpen(true)}
                className="inline-flex min-h-8 items-center gap-1.5 rounded-sm border border-[#EE7D26]/60 bg-[#1C1611] px-2.5 font-mono text-[11px] font-bold tracking-wider text-[#F3EAD9] transition-colors hover:bg-[#EE7D26] hover:text-[#14100C]"
              >
                <FolderOpen className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{pickText(archiveCopy.allProjectsBtn, locale)}</span>
              </button>
            </div>
          </div>

          <div
            role="tablist"
            aria-label="Project archive categories"
            className="mb-4 flex flex-wrap items-center justify-between gap-2"
          >
            <div className="flex flex-wrap gap-1.5">
              {archiveCopy.filters.map((tab) => {
                const selected = activeCategory === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    data-testid={`archive-filter-${tab.id}`}
                    onClick={() => handleCategoryChange(tab.id)}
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

            <div className="flex items-center gap-1.5">
              <ArrowUpDown
                className="h-3.5 w-3.5 text-[#B3A38E]"
                aria-hidden="true"
              />
              <div
                role="group"
                aria-label="Sort projects"
                className="inline-flex rounded-sm border border-[#3A2D22] bg-[#1C1611] p-0.5 font-mono text-[10px]"
              >
                {archiveCopy.sortModes.map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    data-testid={`archive-sort-${m.id}`}
                    aria-pressed={sortMode === m.id}
                    onClick={() => handleSortChange(m.id)}
                    className={cn(
                      "rounded-xs px-2 py-1 font-bold tracking-wider transition-colors",
                      sortMode === m.id
                        ? "bg-[#EE7D26] text-[#14100C]"
                        : "text-[#B3A38E] hover:text-[#F3EAD9]",
                    )}
                  >
                    {pickText(m.label, locale)}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div
            ref={viewportRef}
            className={cn(
              "w-full",
              usePinnedScroll
                ? "overflow-hidden"
                : "snap-x snap-mandatory overflow-x-auto pb-3",
            )}
          >
            <motion.ol
              ref={trackRef}
              style={usePinnedScroll ? { x: trackX } : undefined}
              className="flex w-max gap-5 lg:gap-7"
            >
              {visibleItems.map((project, idx) => (
                <ProjectShowcaseCard
                  key={project.id}
                  project={project}
                  indexLabel={padTwo(idx + 1)}
                  locale={locale}
                  hasLiveDemo={hasInteractiveDemo(project)}
                  onLaunchDemo={() => handleLaunchDemo(project)}
                  onReadCaseStudy={() => setSelectedProject(project)}
                />
              ))}
            </motion.ol>
          </div>
        </div>
      </div>

      <CaseStudyModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onOpenPacman={() => setPacmanOpen(true)}
      />

      <PacmanGameModal
        open={pacmanOpen}
        onClose={() => setPacmanOpen(false)}
      />

      <AllProjectsModal
        open={directoryOpen}
        onClose={() => setDirectoryOpen(false)}
        onSelectCaseStudy={(project) => setSelectedProject(project)}
        onLaunchDemo={handleLaunchDemo}
      />
    </section>
  );
}
