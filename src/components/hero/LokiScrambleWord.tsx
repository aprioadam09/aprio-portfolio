"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { usePortfolioPreferences } from "@/context/PortfolioPreferencesContext";
import {
  LOKI_APRIO_LETTERS,
  LOKI_COLOR_POOL,
  LOKI_CURATED_FONTS,
  LOKI_PHOSPHOR_GREEN,
  heroCopy,
} from "@/data/hero";
import { pickText } from "@/data/i18n";

interface LetterState {
  fontIndex: number;
  color: string;
  glitching: boolean;
}

const INITIAL_STATE: LetterState[] = [
  { fontIndex: 0, color: "#EE7D26", glitching: false },
  { fontIndex: 1, color: "#F3EAD9", glitching: false },
  { fontIndex: 10, color: "#F3A01E", glitching: false },
  { fontIndex: 5, color: LOKI_PHOSPHOR_GREEN, glitching: false },
  { fontIndex: 17, color: "#E5C49F", glitching: false },
];

function pickDistinctFontIndex(used: Set<number>): number {
  const candidates: number[] = [];
  for (let i = 0; i < LOKI_CURATED_FONTS.length; i++) {
    if (!used.has(i)) candidates.push(i);
  }
  return candidates[Math.floor(Math.random() * candidates.length)] ?? 0;
}

function pickValidColor(
  forbiddenColors: Set<string>,
  greenCount: number,
): string {
  const candidates = LOKI_COLOR_POOL.filter((c) => {
    if (forbiddenColors.has(c)) return false;
    if (c === LOKI_PHOSPHOR_GREEN && greenCount >= 2) return false;
    return true;
  });
  return candidates[Math.floor(Math.random() * candidates.length)] ?? "#F3EAD9";
}

function generateFreshCombination(prev: LetterState[]): LetterState[] {
  const next: LetterState[] = [];
  const usedFonts = new Set<number>();
  let greenCount = 0;

  for (let i = 0; i < LOKI_APRIO_LETTERS.length; i++) {
    const excludeFonts = new Set<number>(usedFonts);
    excludeFonts.add(prev[i].fontIndex);
    const fontIndex = pickDistinctFontIndex(excludeFonts);
    usedFonts.add(fontIndex);

    const forbiddenColors = new Set<string>();
    if (i > 0) forbiddenColors.add(next[i - 1].color);
    const color = pickValidColor(forbiddenColors, greenCount);
    if (color === LOKI_PHOSPHOR_GREEN) greenCount++;

    next.push({ fontIndex, color, glitching: false });
  }
  return next;
}

export function LokiScrambleWord() {
  const { locale, reducedMotion } = usePortfolioPreferences();
  const [letters, setLetters] = useState<LetterState[]>(INITIAL_STATE);
  const stateRef = useRef<LetterState[]>(INITIAL_STATE);
  const timersRef = useRef<number[]>([]);
  const buttonRef = useRef<HTMLButtonElement | null>(null);
  const inViewRef = useRef(true);

  useEffect(() => {
    const el = buttonRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      (entries) => {
        inViewRef.current = Boolean(entries[0]?.isIntersecting);
      },
      { threshold: 0.1 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    stateRef.current = letters;
  }, [letters]);

  const clearAllTimers = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  }, []);

  const runScramble = useCallback(() => {
    if (reducedMotion) return;

    clearAllTimers();
    const targetState = generateFreshCombination(stateRef.current);
    const steps = 10;
    let elapsed = 0;

    for (let step = 0; step < steps; step++) {
      const delay = Math.round(70 + (step / steps) * (step / steps) * 210);
      elapsed += delay;

      const timerId = window.setTimeout(() => {
        const lockCount = Math.max(0, step - 4);
        setLetters((prev) => {
          const usedFonts = new Set<number>();
          let greenCount = 0;
          const frame: LetterState[] = [];

          for (let idx = 0; idx < LOKI_APRIO_LETTERS.length; idx++) {
            if (idx < lockCount) {
              usedFonts.add(targetState[idx].fontIndex);
              if (targetState[idx].color === LOKI_PHOSPHOR_GREEN) greenCount++;
              frame.push(targetState[idx]);
              continue;
            }
            const excludeFonts = new Set<number>(usedFonts);
            excludeFonts.add(prev[idx].fontIndex);
            const fontIndex = pickDistinctFontIndex(excludeFonts);
            usedFonts.add(fontIndex);

            const forbiddenColors = new Set<string>();
            if (idx > 0) forbiddenColors.add(frame[idx - 1].color);
            const color = pickValidColor(forbiddenColors, greenCount);
            if (color === LOKI_PHOSPHOR_GREEN) greenCount++;

            frame.push({ fontIndex, color, glitching: true });
          }
          return frame;
        });
      }, elapsed);

      timersRef.current.push(timerId);
    }

    const settleId = window.setTimeout(() => {
      setLetters(targetState);
    }, elapsed + 120);
    timersRef.current.push(settleId);
  }, [clearAllTimers, reducedMotion]);

  useEffect(() => {
    runScramble();
    return clearAllTimers;
  }, [runScramble, clearAllTimers]);

  useEffect(() => {
    if (reducedMotion) return;

    const interval = window.setInterval(() => {
      if (document.hidden || !inViewRef.current) return;
      const targetIdx = Math.floor(Math.random() * LOKI_APRIO_LETTERS.length);

      setLetters((prev) => {
        const usedFonts = new Set<number>(prev.map((item) => item.fontIndex));
        const newFontIdx = pickDistinctFontIndex(usedFonts);

        const otherGreenCount = prev.reduce(
          (acc, item, idx) =>
            idx !== targetIdx && item.color === LOKI_PHOSPHOR_GREEN
              ? acc + 1
              : acc,
          0,
        );
        const forbiddenColors = new Set<string>();
        if (targetIdx > 0) forbiddenColors.add(prev[targetIdx - 1].color);
        if (targetIdx < prev.length - 1) {
          forbiddenColors.add(prev[targetIdx + 1].color);
        }
        const newColor = pickValidColor(forbiddenColors, otherGreenCount);

        return prev.map((item, idx) =>
          idx === targetIdx
            ? { fontIndex: newFontIdx, color: newColor, glitching: true }
            : item,
        );
      });

      const calmId = window.setTimeout(() => {
        setLetters((prev) =>
          prev.map((item, idx) =>
            idx === targetIdx ? { ...item, glitching: false } : item,
          ),
        );
      }, 220);
      timersRef.current.push(calmId);
    }, 2800);

    return () => window.clearInterval(interval);
  }, [reducedMotion]);

  return (
    <button
      ref={buttonRef}
      type="button"
      onClick={runScramble}
      onMouseEnter={runScramble}
      data-testid="loki-aprio-word"
      aria-label={`APRIO. ${pickText(heroCopy.scrambleHint, locale)}`}
      title={pickText(heroCopy.scrambleHint, locale)}
      className="group inline-flex h-[70px] cursor-pointer items-center gap-1 overflow-visible rounded-sm px-1.5 text-left sm:h-[90px] lg:h-[104px] focus-visible:outline-2 focus-visible:outline-[#EE7D26]"
    >
      {LOKI_APRIO_LETTERS.map((spec, idx) => {
        const current = letters[idx];
        const fontSpec =
          LOKI_CURATED_FONTS[current.fontIndex] ?? LOKI_CURATED_FONTS[0];
        return (
          <span
            key={spec.char + idx}
            data-testid={`loki-letter-${idx}`}
            data-font-index={current.fontIndex}
            data-color={current.color}
            style={{
              fontFamily: fontSpec.fontVar,
              color: current.color,
              fontStyle: fontSpec.italic ? "italic" : "normal",
              transform: fontSpec.scale ? `scale(${fontSpec.scale})` : undefined,
              textShadow: current.glitching
                ? "1px 0 0 rgba(224,73,43,0.8), -1px 0 0 rgba(52,211,153,0.7)"
                : "0 0 18px rgba(238,125,38,0.18)",
            }}
            className="inline-flex h-full w-[52px] select-none items-center justify-center text-5xl leading-none sm:w-[70px] sm:text-7xl lg:w-[86px] lg:text-[5rem]"
          >
            {spec.char}
          </span>
        );
      })}
    </button>
  );
}
