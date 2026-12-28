"use client";

import { useEffect, useState } from "react";
import { ExternalLink, FileText, Lock, Search, Terminal, X } from "lucide-react";
import { usePortfolioPreferences } from "@/context/PortfolioPreferencesContext";
import { pickText } from "@/data/i18n";
import { archiveCopy, projectArchiveItems } from "@/data/projects";
import { useBodyScrollLock } from "@/lib/hooks/useBodyScrollLock";
import type { ProjectArchiveItem } from "@/types/portfolio";

interface AllProjectsModalProps {
  open: boolean;
  onClose: () => void;
  onSelectCaseStudy: (project: ProjectArchiveItem) => void;
  onLaunchDemo: (project: ProjectArchiveItem) => void;
}

export function AllProjectsModal({
  open,
  onClose,
  onSelectCaseStudy,
  onLaunchDemo,
}: AllProjectsModalProps) {
  const { locale } = usePortfolioPreferences();
  const [query, setQuery] = useState("");

  useBodyScrollLock(open);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const q = query.trim().toLowerCase();
  const filtered = projectArchiveItems.filter((item) => {
    if (!q) return true;
    return (
      item.title.en.toLowerCase().includes(q) ||
      item.title.id.toLowerCase().includes(q) ||
      item.fileCode.toLowerCase().includes(q) ||
      item.techStack.some((t) => t.toLowerCase().includes(q))
    );
  });

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={pickText(archiveCopy.allProjectsTitle, locale)}
      data-testid="all-projects-modal"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="flex max-h-[85dvh] w-full max-w-3xl flex-col rounded-sm border-2 border-[#EE7D26] bg-[#14100C] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#3A2D22] bg-[#1C1611] px-4 py-3">
          <div>
            <p className="font-mono text-[10px] tracking-[0.18em] text-[#EE7D26]">
              SEC-04 // {projectArchiveItems.length} RECORDS
            </p>
            <h3 className="font-display text-2xl tracking-wider text-[#F3EAD9]">
              {pickText(archiveCopy.allProjectsTitle, locale)}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close directory"
            data-testid="all-projects-close"
            className="inline-flex h-9 w-9 items-center justify-center rounded-sm border border-[#3A2D22] text-[#F3EAD9] hover:border-[#EE7D26] hover:text-[#EE7D26]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="border-b border-[#3A2D22] px-4 py-3">
          <div className="relative">
            <Search
              className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#B3A38E]"
              aria-hidden="true"
            />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={pickText(archiveCopy.searchPlaceholder, locale)}
              data-testid="all-projects-search"
              className="w-full rounded-sm border border-[#3A2D22] bg-[#1C1611] py-2 pr-3 pl-9 font-mono text-xs text-[#F3EAD9] placeholder:text-[#B3A38E]/60 focus:border-[#EE7D26] focus:outline-none"
            />
          </div>
        </div>

        <div className="flex-1 space-y-2 overflow-y-auto p-4">
          {filtered.length === 0 ? (
            <p className="py-8 text-center font-mono text-xs text-[#B3A38E]">
              {pickText(archiveCopy.noMatches, locale)}
            </p>
          ) : (
            filtered.map((item) => {
              const hasDemo =
                item.demoType === "onnx-cacnet" ||
                item.demoType === "mediapipe-sibi" ||
                item.demoType === "rag-simulator";
              return (
                <div
                  key={item.id}
                  className="flex flex-wrap items-center justify-between gap-3 rounded-sm border border-[#3A2D22] bg-[#1C1611] px-3.5 py-2.5 transition-colors hover:border-[#EE7D26]/60"
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2 font-mono text-[10px]">
                      <span className="text-[#EE7D26]">{item.fileCode}</span>
                      <span className="text-[#B3A38E]">
                        {item.category.toUpperCase()}
                      </span>
                      {item.confidential && (
                        <span className="inline-flex items-center gap-1 text-[#E0492B]">
                          <Lock className="h-2.5 w-2.5" aria-hidden="true" />
                          NDA
                        </span>
                      )}
                    </div>
                    <p className="truncate font-display text-xl tracking-wide text-[#F3EAD9]">
                      {pickText(item.title, locale)}
                    </p>
                    <p className="truncate font-mono text-[10px] text-[#B3A38E]">
                      {item.techStack.slice(0, 4).join(" / ")}
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    {hasDemo ? (
                      <button
                        type="button"
                        onClick={() => {
                          onClose();
                          onLaunchDemo(item);
                        }}
                        className="inline-flex min-h-8 items-center gap-1.5 rounded-sm bg-[#EE7D26] px-2.5 font-mono text-[10px] font-bold text-[#14100C] hover:bg-[#F3A01E]"
                      >
                        <Terminal className="h-3 w-3" aria-hidden="true" />
                        <span>{pickText(archiveCopy.launchDemo, locale)}</span>
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => {
                          onClose();
                          onSelectCaseStudy(item);
                        }}
                        className="inline-flex min-h-8 items-center gap-1.5 rounded-sm border border-[#3A2D22] bg-[#14100C] px-2.5 font-mono text-[10px] font-bold text-[#F3EAD9] hover:border-[#EE7D26]"
                      >
                        <FileText className="h-3 w-3 text-[#EE7D26]" aria-hidden="true" />
                        <span>{pickText(archiveCopy.readCaseStudy, locale)}</span>
                      </button>
                    )}

                    {item.repoUrl && (
                      <a
                        href={item.repoUrl}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`${pickText(item.title, locale)} GitHub`}
                        className="inline-flex min-h-8 items-center justify-center rounded-sm border border-[#3A2D22] bg-[#14100C] px-2 text-[#B3A38E] hover:border-[#EE7D26] hover:text-[#F3EAD9]"
                      >
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
