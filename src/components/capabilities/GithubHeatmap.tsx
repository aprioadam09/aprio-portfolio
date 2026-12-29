"use client";

import { useEffect, useState } from "react";
import { ExternalLink, GitCommitHorizontal } from "lucide-react";
import { usePortfolioPreferences } from "@/context/PortfolioPreferencesContext";
import { pickText } from "@/data/i18n";
import { profileData } from "@/data/profile";
import { capabilitiesCopy } from "@/data/skills";
import type {
  GithubContributionDay,
  GithubContributionsPayload,
} from "@/types/portfolio";

const TVA_LEVEL_COLORS: Record<0 | 1 | 2 | 3 | 4, string> = {
  0: "#1E1813",
  1: "#5C2E0E",
  2: "#A84D12",
  3: "#EE7D26",
  4: "#FFC15E",
};

export function GithubHeatmap() {
  const { locale } = usePortfolioPreferences();
  const [data, setData] = useState<GithubContributionsPayload | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedDay, setSelectedDay] = useState<GithubContributionDay | null>(
    null,
  );

  useEffect(() => {
    const controller = new AbortController();
    async function load() {
      try {
        const res = await fetch("/api/github-contributions", {
          signal: controller.signal,
        });
        if (!res.ok) throw new Error("Failed");
        const json = (await res.json()) as GithubContributionsPayload;
        if (!controller.signal.aborted) {
          setData(json);
          setLoading(false);
        }
      } catch {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }
    void load();
    return () => {
      controller.abort();
    };
  }, []);

  return (
    <div
      data-testid="github-heatmap"
      className="rounded-sm border border-[#3A2D22] bg-[#1C1611] p-4"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#3A2D22] pb-2.5">
        <div className="flex items-center gap-2">
          <GitCommitHorizontal
            className="h-4 w-4 text-[#EE7D26]"
            aria-hidden="true"
          />
          <h3 className="font-mono text-[11px] font-bold tracking-[0.16em] text-[#EE7D26]">
            {pickText(capabilitiesCopy.heatmapTitle, locale)}
          </h3>
        </div>

        <div className="flex items-center gap-3">
          {data && (
            <span
              data-testid="github-sync-badge"
              className="inline-flex items-center gap-1.5 border border-[#3A2D22] bg-[#14100C] px-2 py-0.5 font-mono text-[10px] tracking-wider text-[#B3A38E]"
            >
              <span
                className={
                  data.isFallback
                    ? "h-1.5 w-1.5 rounded-full bg-[#FBBF24]"
                    : "h-1.5 w-1.5 rounded-full bg-[#34D399]"
                }
                aria-hidden="true"
              />
              {data.isFallback
                ? pickText(capabilitiesCopy.fallbackBadge, locale)
                : pickText(capabilitiesCopy.liveBadge, locale)}
            </span>
          )}
          <a
            href={profileData.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 font-mono text-xs text-[#F3EAD9] transition-colors hover:text-[#EE7D26]"
          >
            <span>@{profileData.githubUsername}</span>
            <ExternalLink className="h-3 w-3 text-[#EE7D26]" aria-hidden="true" />
          </a>
        </div>
      </div>

      {loading ? (
        <div className="py-6 text-center font-mono text-xs text-[#B3A38E]">
          {pickText(capabilitiesCopy.loadingHeatmap, locale)}
        </div>
      ) : !data ? (
        <div className="py-6 text-center font-mono text-xs text-[#B3A38E]">
          Failed to load GitHub activity. Open the profile link above to view directly.
        </div>
      ) : (
        <div className="mt-3">
          <div className="mb-2 flex flex-wrap items-baseline justify-between gap-2">
            <p className="font-mono text-xs text-[#F3EAD9] tabular-nums">
              <span className="text-sm font-bold text-[#EE7D26]">
                {data.totalContributions.toLocaleString()}
              </span>{" "}
              <span className="text-[#B3A38E]">
                {pickText(capabilitiesCopy.contributionsLabel, locale)}
              </span>
            </p>
            <p
              data-testid="github-cell-readout"
              className="font-mono text-[11px] text-[#B3A38E] tabular-nums"
            >
              {selectedDay
                ? `${selectedDay.date} · ${selectedDay.count} commits`
                : pickText(capabilitiesCopy.hoverHint, locale)}
            </p>
          </div>

          <div className="overflow-x-auto pb-1">
            <div className="inline-flex gap-[3px]">
              {data.weeks.map((week, wIdx) => (
                <div key={wIdx} className="flex flex-col gap-[3px]">
                  {week.days.map((day) => (
                    <button
                      key={day.date}
                      type="button"
                      onMouseEnter={() => setSelectedDay(day)}
                      onFocus={() => setSelectedDay(day)}
                      onClick={() => setSelectedDay(day)}
                      aria-label={`${day.date}: ${day.count} contributions`}
                      style={{ backgroundColor: TVA_LEVEL_COLORS[day.level] }}
                      className="h-[11px] w-[11px] rounded-[2px] border border-[#3A2D22]/40 transition-transform hover:scale-125 focus-visible:outline-1 focus-visible:outline-[#F3EAD9]"
                    />
                  ))}
                </div>
              ))}
            </div>
          </div>

          <div className="mt-1.5 flex items-center justify-end gap-1.5 font-mono text-[10px] text-[#B3A38E]">
            <span>{pickText(capabilitiesCopy.less, locale)}</span>
            {([0, 1, 2, 3, 4] as const).map((lvl) => (
              <span
                key={lvl}
                style={{ backgroundColor: TVA_LEVEL_COLORS[lvl] }}
                className="h-2.5 w-2.5 rounded-[2px] border border-[#3A2D22]/60"
                aria-hidden="true"
              />
            ))}
            <span>{pickText(capabilitiesCopy.more, locale)}</span>
          </div>
        </div>
      )}
    </div>
  );
}
