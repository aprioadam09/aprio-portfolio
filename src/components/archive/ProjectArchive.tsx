"use client";

import { useState } from "react";
import { ExternalLink, FileText, Lock, Terminal } from "lucide-react";
import { CaseStudyModal } from "@/components/archive/CaseStudyModal";
import { usePortfolioPreferences } from "@/context/PortfolioPreferencesContext";
import { useTemPad, type AiLabDemoId } from "@/context/TemPadContext";
import { pickText } from "@/data/i18n";
import { archiveCopy, projectArchiveItems } from "@/data/projects";
import { cn } from "@/lib/utils";
import type { ProjectArchiveItem, ProjectCategory } from "@/types/portfolio";

function getDemoId(project: ProjectArchiveItem): AiLabDemoId | null {
  if (project.demoType === "onnx-cacnet") return "cacnet";
  if (project.demoType === "mediapipe-sibi") return "sibi";
  if (project.demoType === "rag-simulator") return "rag";
  return null;
}

export function ProjectArchive() {
  const { locale } = usePortfolioPreferences();
  const { openTemPad } = useTemPad();
  const [activeCategory, setActiveCategory] = useState<"all" | ProjectCategory>(
    "all",
  );
  const [selectedProject, setSelectedProject] =
    useState<ProjectArchiveItem | null>(null);

  const visibleItems =
    activeCategory === "all"
      ? projectArchiveItems
      : projectArchiveItems.filter((item) => item.category === activeCategory);

  return (
    <section
      id="archives"
      className="scroll-mt-16 border-b border-[#3A2D22] bg-[#14100C]"
    >
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-[#3A2D22] pb-3">
          <div className="flex items-center gap-3">
            <span className="bg-[#EE7D26] px-2 py-0.5 font-mono text-xs font-bold tracking-wider text-[#14100C]">
              {archiveCopy.sectionCode}
            </span>
            <h2 className="font-display text-3xl tracking-wider text-[#F3EAD9] sm:text-4xl">
              {pickText(archiveCopy.sectionTitle, locale)}
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Project archive categories"
            className="flex flex-wrap gap-1.5"
          >
            {archiveCopy.filters.map((tab) => {
              const selected = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  data-testid={`archive-filter-${tab.id}`}
                  onClick={() => setActiveCategory(tab.id)}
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

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {visibleItems.map((project) => {
            const demoId = getDemoId(project);
            return (
              <article
                key={project.id}
                data-testid={`project-card-${project.id}`}
                className="flex flex-col justify-between rounded-sm border border-[#3A2D22] bg-[#1C1611] p-5 transition-colors hover:border-[#EE7D26]/70"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] font-bold tracking-wider text-[#EE7D26]">
                      {project.fileCode}
                    </span>
                    {demoId ? (
                      <span className="inline-flex items-center gap-1 border border-[#34D399]/40 bg-[#14100C] px-2 py-0.5 font-mono text-[10px] text-[#34D399]">
                        {pickText(archiveCopy.liveBadge, locale)}
                      </span>
                    ) : project.confidential ? (
                      <span className="inline-flex items-center gap-1 border border-[#E0492B]/40 bg-[#14100C] px-2 py-0.5 font-mono text-[10px] text-[#E0492B]">
                        <Lock className="h-2.5 w-2.5" aria-hidden="true" />
                        {pickText(archiveCopy.confidentialBadge, locale)}
                      </span>
                    ) : null}
                  </div>

                  <h3 className="mt-2 font-display text-2xl tracking-wide text-[#F3EAD9]">
                    {pickText(project.title, locale)}
                  </h3>

                  <p className="mt-2 text-xs leading-relaxed text-[#B3A38E]">
                    {pickText(project.summary, locale)}
                  </p>

                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {project.techStack.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-xs border border-[#3A2D22] bg-[#14100C] px-2 py-0.5 font-mono text-[10px] text-[#F3EAD9]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-[#3A2D22] pt-3">
                  {demoId ? (
                    <button
                      type="button"
                      onClick={() => openTemPad("ai-lab", demoId)}
                      data-testid={`launch-demo-${project.id}`}
                      className="inline-flex min-h-9 flex-1 items-center justify-center gap-1.5 rounded-sm bg-[#EE7D26] px-3 font-mono text-[11px] font-bold tracking-wider text-[#14100C] transition-colors hover:bg-[#F3A01E]"
                    >
                      <Terminal className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{pickText(archiveCopy.launchDemo, locale)}</span>
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      data-testid={`case-study-btn-${project.id}`}
                      className="inline-flex min-h-9 flex-1 items-center justify-center gap-1.5 rounded-sm border border-[#3A2D22] bg-[#14100C] px-3 font-mono text-[11px] font-bold tracking-wider text-[#F3EAD9] transition-colors hover:border-[#EE7D26]"
                    >
                      <FileText className="h-3.5 w-3.5 text-[#EE7D26]" aria-hidden="true" />
                      <span>{pickText(archiveCopy.readCaseStudy, locale)}</span>
                    </button>
                  )}

                  {project.repoUrl && (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${pickText(project.title, locale)} GitHub`}
                      className="inline-flex min-h-9 items-center justify-center gap-1 rounded-sm border border-[#3A2D22] bg-[#14100C] px-2.5 font-mono text-[11px] text-[#B3A38E] transition-colors hover:border-[#EE7D26] hover:text-[#F3EAD9]"
                    >
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>

      <CaseStudyModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
