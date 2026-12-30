"use client";

import { useEffect, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Database,
  ExternalLink,
  Gamepad2,
  Globe,
  Lock,
  Terminal,
  X,
} from "lucide-react";
import { usePortfolioPreferences } from "@/context/PortfolioPreferencesContext";
import { useTemPad, type AiLabDemoId } from "@/context/TemPadContext";
import { pickText } from "@/data/i18n";
import { archiveCopy } from "@/data/projects";
import { useBodyScrollLock } from "@/lib/hooks/useBodyScrollLock";
import { cn } from "@/lib/utils";
import type { ProjectArchiveItem } from "@/types/portfolio";

interface CaseStudyModalProps {
  project: ProjectArchiveItem | null;
  onClose: () => void;
  onOpenPacman?: () => void;
}

function demoIdForProject(project: ProjectArchiveItem): AiLabDemoId | null {
  if (project.demoType === "onnx-cacnet") return "cacnet";
  if (project.demoType === "mediapipe-sibi") return "sibi";
  if (project.demoType === "rag-simulator") return "rag";
  return null;
}

export function CaseStudyModal({
  project,
  onClose,
  onOpenPacman,
}: CaseStudyModalProps) {
  const { locale } = usePortfolioPreferences();
  const { openTemPad } = useTemPad();
  const [slideIdx, setSlideIdx] = useState(0);

  useBodyScrollLock(Boolean(project));

  useEffect(() => {
    setSlideIdx(0);
  }, [project?.id]);

  const gallery = !project?.confidential ? (project?.gallery ?? []) : [];
  const totalSlides = gallery.length;

  useEffect(() => {
    if (!project) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      } else if (event.key === "ArrowLeft" && totalSlides > 1) {
        setSlideIdx((i) => (i - 1 + totalSlides) % totalSlides);
      } else if (event.key === "ArrowRight" && totalSlides > 1) {
        setSlideIdx((i) => (i + 1) % totalSlides);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [project, onClose, totalSlides]);

  if (!project) return null;

  const demoId = demoIdForProject(project);
  const currentSlide = gallery[slideIdx] ?? gallery[0];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-title"
      data-testid="case-study-modal"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#14100C]/85 p-4 backdrop-blur-xs"
    >
      <div
        onClick={(event) => event.stopPropagation()}
        className="max-h-[88dvh] w-full max-w-2xl overflow-y-auto rounded-lg border-2 border-[#EE7D26] bg-[#1C1611] p-6 shadow-2xl"
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#3A2D22] pb-4">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="bg-[#EE7D26] px-2 py-0.5 font-mono text-[10px] font-bold tracking-wider text-[#14100C]">
                {project.fileCode}
              </span>
              {project.confidential && (
                <span className="inline-flex items-center gap-1 border border-[#E0492B]/60 bg-[#14100C] px-2 py-0.5 font-mono text-[10px] text-[#E0492B]">
                  <Lock className="h-3 w-3" aria-hidden="true" />
                  {pickText(archiveCopy.confidentialBadge, locale)}
                </span>
              )}
            </div>
            <h3
              id="case-study-title"
              className="mt-2 font-display text-3xl tracking-wide text-[#F3EAD9]"
            >
              {pickText(project.title, locale)}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            data-testid="case-study-close"
            aria-label={pickText(archiveCopy.modalClose, locale)}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-sm border border-[#3A2D22] text-[#F3EAD9] hover:border-[#EE7D26]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Interactive Multi-Photo Project Gallery (Non-NDA projects) */}
        {currentSlide && (
          <div data-testid="case-study-gallery" className="mt-4">
            <div className="mb-1.5 flex items-center justify-between font-mono text-[10px]">
              <span className="font-bold tracking-[0.16em] text-[#EE7D26]">
                {pickText(archiveCopy.galleryHeading, locale)}
              </span>
              {totalSlides > 1 && (
                <span className="tabular-nums text-[#B3A38E]">
                  {`${String(slideIdx + 1).padStart(2, "0")} / ${String(totalSlides).padStart(2, "0")}`}
                </span>
              )}
            </div>

            <div className="relative aspect-[16/9] w-full overflow-hidden rounded-sm border border-[#3A2D22] bg-[#111520]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={currentSlide.src}
                alt={pickText(currentSlide.caption, locale)}
                className="h-full w-full object-contain"
              />
              {totalSlides > 1 && (
                <>
                  <button
                    type="button"
                    aria-label="Previous photo"
                    data-testid="gallery-prev"
                    onClick={() =>
                      setSlideIdx((i) => (i - 1 + totalSlides) % totalSlides)
                    }
                    className="absolute top-1/2 left-2 inline-flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-[#3A2D22] bg-[#14100C]/85 text-[#F3EAD9] hover:border-[#EE7D26]"
                  >
                    <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next photo"
                    data-testid="gallery-next"
                    onClick={() => setSlideIdx((i) => (i + 1) % totalSlides)}
                    className="absolute top-1/2 right-2 inline-flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-[#3A2D22] bg-[#14100C]/85 text-[#F3EAD9] hover:border-[#EE7D26]"
                  >
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </>
              )}
            </div>

            <p className="mt-1.5 font-mono text-[11px] leading-snug text-[#B3A38E]">
              {pickText(currentSlide.caption, locale)}
            </p>

            {totalSlides > 1 && (
              <div className="mt-2 flex gap-2 overflow-x-auto pb-1">
                {gallery.map((img, i) => (
                  <button
                    key={img.src}
                    type="button"
                    onClick={() => setSlideIdx(i)}
                    aria-label={`Photo ${i + 1}`}
                    className={cn(
                      "h-12 w-20 shrink-0 overflow-hidden rounded-xs border transition-colors",
                      i === slideIdx
                        ? "border-[#EE7D26] ring-1 ring-[#EE7D26]"
                        : "border-[#3A2D22] opacity-65 hover:opacity-100",
                    )}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={img.src}
                      alt=""
                      className="h-full w-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        <p className="mt-4 text-sm leading-relaxed text-[#F3EAD9]">
          {pickText(project.summary, locale)}
        </p>

        {project.confidential && (
          <p className="mt-3 rounded-sm border border-[#E0492B]/40 bg-[#14100C] px-3 py-2 font-mono text-xs text-[#B3A38E]">
            {pickText(archiveCopy.confidentialNote, locale)}
          </p>
        )}

        <div className="mt-5">
          <h4 className="font-mono text-xs font-bold tracking-[0.16em] text-[#EE7D26]">
            {pickText(archiveCopy.highlightsHeading, locale)}
          </h4>
          <ul className="mt-2 space-y-2 text-sm leading-relaxed text-[#B3A38E]">
            {project.highlights.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span
                  className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#EE7D26]"
                  aria-hidden="true"
                />
                <span>{pickText(item, locale)}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-5">
          <h4 className="font-mono text-xs font-bold tracking-[0.16em] text-[#EE7D26]">
            {pickText(archiveCopy.stackHeading, locale)}
          </h4>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="rounded-sm border border-[#3A2D22] bg-[#14100C] px-2.5 py-1 font-mono text-[11px] text-[#F3EAD9]"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-end gap-2 border-t border-[#3A2D22] pt-4">
          {demoId && (
            <button
              type="button"
              onClick={() => {
                onClose();
                openTemPad("ai-lab", demoId);
              }}
              className="inline-flex min-h-10 items-center gap-1.5 rounded-sm bg-[#EE7D26] px-4 font-mono text-xs font-bold tracking-wider text-[#14100C] hover:bg-[#F3A01E]"
            >
              <Terminal className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{pickText(archiveCopy.launchDemo, locale)}</span>
            </button>
          )}
          {project.demoType === "playable-pacman" && (
            <button
              type="button"
              onClick={() => {
                onClose();
                if (onOpenPacman) onOpenPacman();
                else openTemPad("ai-lab", "pacman");
              }}
              className="inline-flex min-h-10 items-center gap-1.5 rounded-sm bg-[#EE7D26] px-4 font-mono text-xs font-bold tracking-wider text-[#14100C] hover:bg-[#F3A01E]"
            >
              <Gamepad2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{pickText(archiveCopy.playGame, locale)}</span>
            </button>
          )}
          {project.demoType === "terminal-socket" && (
            <button
              type="button"
              onClick={() => {
                onClose();
                openTemPad("ai-lab", "socket");
              }}
              className="inline-flex min-h-10 items-center gap-1.5 rounded-sm bg-[#EE7D26] px-4 font-mono text-xs font-bold tracking-wider text-[#14100C] hover:bg-[#F3A01E]"
            >
              <Terminal className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{pickText(archiveCopy.runTerminal, locale)}</span>
            </button>
          )}
          {project.demoUrl && (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-10 items-center gap-1.5 rounded-sm bg-[#EE7D26] px-4 font-mono text-xs font-bold tracking-wider text-[#14100C] hover:bg-[#F3A01E]"
            >
              <Globe className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{pickText(archiveCopy.openLiveSite, locale)}</span>
            </a>
          )}
          {project.datasetUrl && (
            <a
              href={project.datasetUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-10 items-center gap-1.5 rounded-sm border border-[#34D399]/60 bg-[#14100C] px-4 font-mono text-xs font-bold text-[#34D399] hover:border-[#34D399]"
            >
              <Database className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{pickText(archiveCopy.viewDataset, locale)}</span>
            </a>
          )}
          {project.repoUrl && (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-10 items-center gap-1.5 rounded-sm border border-[#3A2D22] bg-[#14100C] px-4 font-mono text-xs font-bold text-[#F3EAD9] hover:border-[#EE7D26]"
            >
              <span>{pickText(archiveCopy.viewCode, locale)}</span>
              <ExternalLink className="h-3.5 w-3.5 text-[#EE7D26]" aria-hidden="true" />
            </a>
          )}
          <button
            type="button"
            onClick={onClose}
            className="min-h-10 rounded-sm border border-[#3A2D22] bg-[#261E17] px-4 font-mono text-xs text-[#F3EAD9] hover:border-[#EE7D26]"
          >
            {pickText(archiveCopy.modalClose, locale)}
          </button>
        </div>
      </div>
    </div>
  );
}
