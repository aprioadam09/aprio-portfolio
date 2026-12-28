"use client";

import { useEffect, useState } from "react";
import { Download, Minus, Terminal } from "lucide-react";
import { usePortfolioPreferences } from "@/context/PortfolioPreferencesContext";
import { useTemPad } from "@/context/TemPadContext";
import { chronoCopy, chronoSectionTips } from "@/data/hero";
import { pickText } from "@/data/i18n";
import { profileData } from "@/data/profile";

const OBSERVED_IDS = [
  "dossier",
  "capabilities",
  "timeline",
  "archives",
  "contact",
];

export function ChronoCompanion() {
  const { locale, chronoMinimized, toggleChronoMinimized } =
    usePortfolioPreferences();
  const { openTemPad } = useTemPad();
  const [activeSection, setActiveSection] = useState("dossier");

  useEffect(() => {
    const elements = OBSERVED_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null,
    );
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { threshold: [0.25, 0.55] },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const currentTip = chronoSectionTips[activeSection] ?? chronoSectionTips.dossier;

  if (chronoMinimized) {
    return (
      <div className="fixed right-4 bottom-4 z-30">
        <button
          type="button"
          onClick={toggleChronoMinimized}
          data-testid="chrono-expand-btn"
          aria-label={pickText(chronoCopy.expandLabel, locale)}
          className="flex h-14 w-14 items-center justify-center overflow-hidden rounded-full border-2 border-[#F3A01E] bg-[#1C1611] shadow-xl transition-transform hover:scale-105"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/assets/chrono-mascot.jpg"
            alt="CHRONO Mascot"
            className="h-full w-full object-cover"
          />
        </button>
      </div>
    );
  }

  return (
    <aside
      data-testid="chrono-companion"
      aria-label="CHRONO portfolio guide"
      className="fixed right-4 bottom-4 z-30 flex max-w-[300px] items-end gap-2.5 sm:max-w-[330px]"
    >
      <div className="rounded-lg border border-[#F3A01E]/60 bg-[#1C1611]/95 p-3 shadow-2xl backdrop-blur-sm">
        <div className="flex items-center justify-between gap-2 border-b border-[#3A2D22] pb-1.5">
          <div className="flex items-center gap-1.5 font-mono text-[10px] tracking-wider">
            <span className="font-bold text-[#F3A01E]">{chronoCopy.name}</span>
            <span className="text-[#B3A38E]">
              {pickText(chronoCopy.roleTag, locale)}
            </span>
          </div>
          <button
            type="button"
            onClick={toggleChronoMinimized}
            data-testid="chrono-minimize-btn"
            aria-label={pickText(chronoCopy.minimizeLabel, locale)}
            className="flex h-7 w-7 items-center justify-center rounded-sm text-[#B3A38E] hover:bg-[#261E17] hover:text-[#F3EAD9]"
          >
            <Minus className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>

        <p
          data-testid="chrono-tip"
          className="mt-2 text-xs leading-relaxed text-[#F3EAD9]"
        >
          {pickText(currentTip, locale)}
        </p>

        <div className="mt-2.5 flex items-center gap-2">
          <button
            type="button"
            onClick={() => openTemPad("ai-lab")}
            className="inline-flex min-h-8 items-center gap-1 rounded-sm bg-[#EE7D26] px-2.5 font-mono text-[10px] font-bold tracking-wider text-[#14100C] hover:bg-[#F3A01E]"
          >
            <Terminal className="h-3 w-3" aria-hidden="true" />
            <span>{pickText(chronoCopy.openTempad, locale)}</span>
          </button>
          <a
            href={profileData.cvPath}
            download={profileData.cvFilename}
            className="inline-flex min-h-8 items-center gap-1 rounded-sm border border-[#3A2D22] bg-[#14100C] px-2.5 font-mono text-[10px] font-bold tracking-wider text-[#F3EAD9] hover:border-[#EE7D26]"
          >
            <Download className="h-3 w-3 text-[#EE7D26]" aria-hidden="true" />
            <span>{pickText(chronoCopy.downloadCv, locale)}</span>
          </a>
        </div>
      </div>

      <div className="h-14 w-14 shrink-0 overflow-hidden rounded-full border-2 border-[#F3A01E] bg-[#1C1611] shadow-xl">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/assets/chrono-mascot.jpg"
          alt="CHRONO Mascot"
          className="h-full w-full object-cover"
        />
      </div>
    </aside>
  );
}
