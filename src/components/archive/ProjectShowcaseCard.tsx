"use client";

import {
  Database,
  ExternalLink,
  FileText,
  Gamepad2,
  Globe,
  Lock,
  Terminal,
} from "lucide-react";
import { ProjectVisualStage } from "@/components/archive/ProjectVisualStage";
import { pickText } from "@/data/i18n";
import { archiveCopy } from "@/data/projects";
import type { Locale, ProjectArchiveItem } from "@/types/portfolio";

interface ProjectShowcaseCardProps {
  project: ProjectArchiveItem;
  indexLabel: string;
  locale: Locale;
  hasLiveDemo: boolean;
  onLaunchDemo: () => void;
  onReadCaseStudy: () => void;
}

export function ProjectShowcaseCard({
  project,
  indexLabel,
  locale,
  hasLiveDemo,
  onLaunchDemo,
  onReadCaseStudy,
}: ProjectShowcaseCardProps) {
  const isPacman = project.demoType === "playable-pacman";
  const isTerminal = project.demoType === "terminal-socket";
  const hasGallery = Boolean(!project.confidential && project.gallery?.length);

  return (
    <li className="w-[86vw] shrink-0 snap-start sm:w-[78vw] lg:w-[min(74vw,900px)]">
      <article
        data-testid={`project-card-${project.id}`}
        className="group/card grid h-full grid-cols-1 gap-5 rounded-sm border border-[#3A2D22] bg-[#1C1611] p-5 transition-colors hover:border-[#EE7D26]/70 lg:h-[420px] lg:grid-cols-[1.05fr_0.95fr] lg:p-6"
      >
        <ProjectVisualStage
          project={project}
          indexLabel={indexLabel}
          hasLiveDemo={hasLiveDemo}
        />

        <div className="flex flex-col justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-xs font-bold tabular-nums text-[#EE7D26]">
                {`${indexLabel} // ${project.fileCode}`}
              </span>
              {hasLiveDemo ? (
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

            <h3 className="mt-2 font-display text-3xl tracking-wide text-[#F3EAD9] lg:text-4xl">
              {pickText(project.title, locale)}
            </h3>

            <p className="mt-2.5 line-clamp-4 text-sm leading-relaxed text-[#B3A38E]">
              {pickText(project.summary, locale)}
            </p>

            <div className="mt-3 flex flex-wrap gap-1.5 sm:mt-4">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-xs border border-[#3A2D22] bg-[#14100C] px-2 py-0.5 font-mono text-[10px] text-[#F3EAD9] sm:px-2.5 sm:py-1 sm:text-[11px]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 border-t border-[#3A2D22] pt-4">
            {hasLiveDemo ? (
              <button
                type="button"
                onClick={onLaunchDemo}
                data-testid={`launch-demo-${project.id}`}
                className="inline-flex min-h-10 flex-1 items-center justify-center gap-1.5 rounded-sm bg-[#EE7D26] px-3 font-mono text-xs font-bold tracking-wider text-[#14100C] transition-colors hover:bg-[#F3A01E]"
              >
                {isPacman ? (
                  <Gamepad2 className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <Terminal className="h-4 w-4" aria-hidden="true" />
                )}
                <span>
                  {isPacman
                    ? pickText(archiveCopy.playGame, locale)
                    : isTerminal
                      ? pickText(archiveCopy.runTerminal, locale)
                      : pickText(archiveCopy.launchDemo, locale)}
                </span>
              </button>
            ) : project.demoUrl ? (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noreferrer"
                data-testid={`live-site-${project.id}`}
                className="inline-flex min-h-10 flex-1 items-center justify-center gap-1.5 rounded-sm bg-[#EE7D26] px-3 font-mono text-xs font-bold tracking-wider text-[#14100C] transition-colors hover:bg-[#F3A01E]"
              >
                <Globe className="h-4 w-4" aria-hidden="true" />
                <span>{pickText(archiveCopy.openLiveSite, locale)}</span>
              </a>
            ) : null}

            {(hasLiveDemo || project.demoUrl || !hasLiveDemo) && (
              <button
                type="button"
                onClick={onReadCaseStudy}
                data-testid={`case-study-btn-${project.id}`}
                className={
                  hasLiveDemo || project.demoUrl
                    ? "inline-flex min-h-10 items-center justify-center gap-1.5 rounded-sm border border-[#3A2D22] bg-[#14100C] px-3 font-mono text-xs font-bold text-[#F3EAD9] transition-colors hover:border-[#EE7D26]"
                    : "inline-flex min-h-10 flex-1 items-center justify-center gap-1.5 rounded-sm border border-[#3A2D22] bg-[#14100C] px-4 font-mono text-xs font-bold tracking-wider text-[#F3EAD9] transition-colors hover:border-[#EE7D26]"
                }
              >
                <FileText className="h-4 w-4 text-[#EE7D26]" aria-hidden="true" />
                <span>
                  {hasLiveDemo || project.demoUrl
                    ? hasGallery
                      ? locale === "id"
                        ? "Galeri"
                        : "Details"
                      : "Details"
                    : pickText(archiveCopy.readCaseStudy, locale)}
                </span>
              </button>
            )}

            {project.datasetUrl && (
              <a
                href={project.datasetUrl}
                target="_blank"
                rel="noreferrer"
                aria-label={`${pickText(project.title, locale)} Kaggle Dataset`}
                className="inline-flex min-h-10 items-center justify-center gap-1 rounded-sm border border-[#34D399]/50 bg-[#14100C] px-2.5 font-mono text-xs text-[#34D399] transition-colors hover:border-[#34D399]"
              >
                <Database className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Kaggle</span>
              </a>
            )}

            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noreferrer"
                aria-label={`${pickText(project.title, locale)} GitHub`}
                className="inline-flex min-h-10 items-center justify-center gap-1.5 rounded-sm border border-[#3A2D22] bg-[#14100C] px-2.5 font-mono text-xs text-[#B3A38E] transition-colors hover:border-[#EE7D26] hover:text-[#F3EAD9]"
              >
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                <span>GitHub</span>
              </a>
            )}
          </div>
        </div>
      </article>
    </li>
  );
}
