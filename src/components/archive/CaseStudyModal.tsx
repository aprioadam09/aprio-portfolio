"use client";

import { useEffect } from "react";
import { ExternalLink, Lock, Terminal, X } from "lucide-react";
import { usePortfolioPreferences } from "@/context/PortfolioPreferencesContext";
import { useTemPad, type AiLabDemoId } from "@/context/TemPadContext";
import { pickText } from "@/data/i18n";
import { archiveCopy } from "@/data/projects";
import { useBodyScrollLock } from "@/lib/hooks/useBodyScrollLock";
import type { ProjectArchiveItem } from "@/types/portfolio";

interface CaseStudyModalProps {
  project: ProjectArchiveItem | null;
  onClose: () => void;
}

function demoIdForProject(project: ProjectArchiveItem): AiLabDemoId | null {
  if (project.demoType === "onnx-cacnet") return "cacnet";
  if (project.demoType === "mediapipe-sibi") return "sibi";
  if (project.demoType === "rag-simulator") return "rag";
  return null;
}

export function CaseStudyModal({ project, onClose }: CaseStudyModalProps) {
  const { locale } = usePortfolioPreferences();
  const { openTemPad } = useTemPad();

  useBodyScrollLock(Boolean(project));

  useEffect(() => {
    if (!project) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  const demoId = demoIdForProject(project);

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
        className="max-h-[85dvh] w-full max-w-2xl overflow-y-auto rounded-lg border-2 border-[#EE7D26] bg-[#1C1611] p-6 shadow-2xl"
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
