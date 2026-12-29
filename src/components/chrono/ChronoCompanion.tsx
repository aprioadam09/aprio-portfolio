"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { usePortfolioPreferences } from "@/context/PortfolioPreferencesContext";
import { useTemPad } from "@/context/TemPadContext";
import {
  CHRONO_POSE_LIST,
  CHRONO_POSES,
  CHRONO_SECTION_POSE,
  type ChronoPoseId,
} from "@/data/chronoPoses";
import { chronoCopy, chronoSectionTips } from "@/data/hero";
import { pickText } from "@/data/i18n";
import { playTempadSfx } from "@/lib/audio/tempadSynthSfx";

const OBSERVED_IDS = [
  "dossier",
  "capabilities",
  "timeline",
  "archives",
  "contact",
];

const POSE_SPRING = {
  type: "spring" as const,
  stiffness: 380,
  damping: 26,
  mass: 0.72,
};

interface ChronoSpriteStageProps {
  activePose: ChronoPoseId;
  hovered: boolean;
  reducedMotion: boolean;
  sizeClass: string;
}

function ChronoSpriteStage({
  activePose,
  hovered,
  reducedMotion,
  sizeClass,
}: ChronoSpriteStageProps) {
  return (
    <div
      data-testid="chrono-sprite-stage"
      data-pose={activePose}
      data-hovered={hovered ? "true" : "false"}
      className={`chrono-float relative ${sizeClass}`}
    >
      <motion.div
        className="relative h-full w-full"
        animate={
          reducedMotion
            ? { y: 0, scale: 1 }
            : hovered
              ? { y: -6, scale: 1.07 }
              : { y: 0, scale: 1 }
        }
        transition={reducedMotion ? { duration: 0 } : POSE_SPRING}
      >
        {CHRONO_POSE_LIST.map((pose) => {
          const isActive = pose.id === activePose;
          return (
            <motion.img
              key={pose.id}
              src={pose.src}
              alt={isActive ? pose.alt : ""}
              aria-hidden={!isActive}
              loading="eager"
              decoding="async"
              draggable={false}
              initial={false}
              animate={{
                opacity: isActive ? 1 : 0,
                scale: isActive ? 1 : 0.9,
                rotate: isActive ? pose.tiltDeg : pose.tiltDeg * -1.4,
              }}
              transition={
                reducedMotion
                  ? { duration: 0 }
                  : {
                      opacity: { duration: 0.2, ease: "easeOut" },
                      scale: POSE_SPRING,
                      rotate: POSE_SPRING,
                    }
              }
              className="pointer-events-none absolute inset-0 h-full w-full select-none object-contain drop-shadow-[0_10px_18px_rgba(0,0,0,0.8)]"
              style={{ zIndex: isActive ? 2 : 1 }}
            />
          );
        })}
      </motion.div>
    </div>
  );
}

export function ChronoCompanion() {
  const {
    locale,
    chronoMinimized,
    toggleChronoMinimized,
    reducedMotion,
    sfxEnabled,
  } = usePortfolioPreferences();
  const { openTemPad } = useTemPad();
  const [activeSection, setActiveSection] = useState("dossier");
  const [isHovered, setIsHovered] = useState(false);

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

  const sectionPose: ChronoPoseId =
    CHRONO_SECTION_POSE[activeSection] ?? "wave";
  const activePose: ChronoPoseId = isHovered ? "hover-float" : sectionPose;
  const currentTip =
    chronoSectionTips[activeSection] ?? chronoSectionTips.dossier;

  const handlePointerEnter = (e: React.PointerEvent) => {
    if (e.pointerType !== "touch") {
      setIsHovered(true);
    }
  };

  const handlePointerLeave = () => {
    setIsHovered(false);
  };

  const handleExpand = () => {
    playTempadSfx("click", sfxEnabled);
    setIsHovered(false);
    toggleChronoMinimized();
  };

  const handleMinimize = () => {
    playTempadSfx("click", sfxEnabled);
    setIsHovered(false);
    toggleChronoMinimized();
  };

  const handleOpenTempad = () => {
    playTempadSfx("confirm", sfxEnabled);
    setIsHovered(false);
    openTemPad("ai-lab");
  };

  if (chronoMinimized) {
    return (
      <div className="fixed right-3 bottom-3 z-30">
        <motion.button
          type="button"
          onClick={handleExpand}
          onPointerEnter={handlePointerEnter}
          onPointerLeave={handlePointerLeave}
          onKeyUp={(e) => {
            if (e.key === "Tab") setIsHovered(true);
          }}
          onBlur={() => setIsHovered(false)}
          whileTap={reducedMotion ? undefined : { scale: 0.92 }}
          data-testid="chrono-expand-btn"
          data-pose={activePose}
          aria-label={`${pickText(chronoCopy.expandLabel, locale)} (${CHRONO_POSES[activePose].alt})`}
          className="group relative flex h-20 w-20 cursor-pointer items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-[#EE7D26]"
        >
          <ChronoSpriteStage
            activePose={activePose}
            hovered={isHovered}
            reducedMotion={reducedMotion}
            sizeClass="h-20 w-20"
          />
        </motion.button>
      </div>
    );
  }

  return (
    <aside
      data-testid="chrono-companion"
      data-pose={activePose}
      aria-label="CHRONO portfolio guide"
      className="fixed right-3 bottom-3 z-30 flex flex-col items-end sm:right-5 sm:bottom-4"
    >
      {/* Vintage 1960s comic oval speech bubble above CHRONO's head */}
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={activeSection}
          initial={
            reducedMotion ? false : { opacity: 0, y: 6, scale: 0.95 }
          }
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={reducedMotion ? undefined : { opacity: 0, y: -4, scale: 0.97 }}
          transition={
            reducedMotion
              ? { duration: 0 }
              : { type: "spring", stiffness: 420, damping: 28 }
          }
          className="relative mb-2 mr-1 max-w-[245px] origin-bottom-right rounded-[46%] border-2 border-[#231510] bg-[#DDD4B8] px-6 py-4 text-center shadow-[0_10px_24px_rgba(0,0,0,0.65)] sm:max-w-[270px]"
        >
          <button
            type="button"
            onClick={handleMinimize}
            data-testid="chrono-minimize-btn"
            aria-label={pickText(chronoCopy.minimizeLabel, locale)}
            className="absolute -top-2 -right-1 flex h-6 w-6 cursor-pointer items-center justify-center rounded-full border border-[#231510] bg-[#EE7D26] text-[#14100C] shadow-sm transition-colors hover:bg-[#F3A01E]"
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
        </motion.div>
      </AnimatePresence>

      {/* Transparent cutout CHRONO character floating directly over dark CRT */}
      <motion.button
        type="button"
        onClick={handleOpenTempad}
        onPointerEnter={handlePointerEnter}
        onPointerLeave={handlePointerLeave}
        onKeyUp={(e) => {
          if (e.key === "Tab") setIsHovered(true);
        }}
        onBlur={() => setIsHovered(false)}
        whileTap={reducedMotion ? undefined : { scale: 0.93 }}
        data-testid="chrono-mascot-btn"
        aria-label={pickText(chronoCopy.openTempad, locale)}
        title={pickText(chronoCopy.openTempad, locale)}
        className="group relative h-28 w-28 cursor-pointer rounded-2xl sm:h-32 sm:w-32"
      >
        <ChronoSpriteStage
          activePose={activePose}
          hovered={isHovered}
          reducedMotion={reducedMotion}
          sizeClass="h-28 w-28 sm:h-32 sm:w-32"
        />
      </motion.button>
    </aside>
  );
}
