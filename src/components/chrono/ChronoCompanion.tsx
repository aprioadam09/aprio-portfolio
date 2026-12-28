"use client";

import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { usePortfolioPreferences } from "@/context/PortfolioPreferencesContext";
import { useTemPad } from "@/context/TemPadContext";
import { chronoCopy, chronoSectionTips } from "@/data/hero";
import { pickText } from "@/data/i18n";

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
    let rafId: number | null = null;

    const syncActiveSection = () => {
      rafId = null;
      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 48;
      if (atBottom) {
        setActiveSection("contact");
        return;
      }

      const focusY = window.innerHeight * 0.42;
      let matched = OBSERVED_IDS[0];

      for (const id of OBSERVED_IDS) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= focusY && rect.bottom >= focusY) {
          matched = id;
          break;
        }
        if (rect.top <= focusY) {
          matched = id;
        }
      }
      setActiveSection(matched);
    };

    const onScroll = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(syncActiveSection);
    };

    syncActiveSection();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const currentTip = chronoSectionTips[activeSection] ?? chronoSectionTips.dossier;

  if (chronoMinimized) {
    return (
      <div className="fixed right-3 bottom-3 z-30">
        <button
          type="button"
          onClick={toggleChronoMinimized}
          data-testid="chrono-expand-btn"
          aria-label={pickText(chronoCopy.expandLabel, locale)}
          className="group relative flex h-20 w-20 cursor-pointer items-center justify-center transition-transform hover:scale-105"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/assets/chrono-mascot.png"
            alt="CHRONO Mascot"
            className="h-full w-full object-contain drop-shadow-[0_8px_16px_rgba(0,0,0,0.75)]"
          />
        </button>
      </div>
    );
  }

  return (
    <aside
      data-testid="chrono-companion"
      aria-label="CHRONO portfolio guide"
      className="fixed right-3 bottom-3 z-30 flex flex-col items-end sm:right-5 sm:bottom-4"
    >
      {/* Vintage 1960s comic oval speech bubble above CHRONO's head */}
      <div className="relative mb-2 mr-1 max-w-[245px] rounded-[46%] border-2 border-[#231510] bg-[#DDD4B8] px-6 py-4 text-center shadow-[0_10px_24px_rgba(0,0,0,0.65)] sm:max-w-[270px]">
        <button
          type="button"
          onClick={toggleChronoMinimized}
          data-testid="chrono-minimize-btn"
          aria-label={pickText(chronoCopy.minimizeLabel, locale)}
          className="absolute -top-2 -right-1 flex h-6 w-6 items-center justify-center rounded-full border border-[#231510] bg-[#EE7D26] text-[#14100C] shadow-sm transition-colors hover:bg-[#F3A01E]"
        >
          <X className="h-3.5 w-3.5" aria-hidden="true" />
        </button>

        <p
          data-testid="chrono-tip"
          className="font-mono text-[11px] leading-snug font-bold tracking-tight text-[#231510]"
        >
          {pickText(currentTip, locale)}
        </p>

        {/* Hand-inked comic speech tail pointing down to CHRONO */}
        <svg
          viewBox="0 0 28 20"
          className="pointer-events-none absolute -bottom-4 right-11 h-5 w-7"
          aria-hidden="true"
        >
          <path
            d="M 4 0 Q 10 10 2 19 Q 16 12 22 0 Z"
            fill="#DDD4B8"
            stroke="#231510"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path d="M 3 0 H 23" stroke="#DDD4B8" strokeWidth="3.5" />
        </svg>
      </div>

      {/* Transparent cutout CHRONO character floating directly over dark CRT */}
      <button
        type="button"
        onClick={() => openTemPad("ai-lab")}
        aria-label={pickText(chronoCopy.openTempad, locale)}
        title={pickText(chronoCopy.openTempad, locale)}
        className="group relative h-28 w-28 cursor-pointer transition-transform hover:scale-105 sm:h-32 sm:w-32"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/assets/chrono-mascot.png"
          alt="CHRONO Mascot"
          className="h-full w-full object-contain drop-shadow-[0_12px_22px_rgba(0,0,0,0.8)]"
          draggable={false}
        />
      </button>
    </aside>
  );
}
