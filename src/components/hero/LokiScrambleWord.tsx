"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { usePortfolioPreferences } from "@/context/PortfolioPreferencesContext";
import {
  LOKI_22_FONTS,
  LOKI_APRIO_LETTERS,
  LOKI_COLOR_POOL,
  heroCopy,
} from "@/data/hero";
import { pickText } from "@/data/i18n";

interface LetterState {
  fontIndex: number;
  color: string;
  glitching: boolean;
}

const INITIAL_STATE: LetterState[] = LOKI_APRIO_LETTERS.map((item, idx) => ({
  fontIndex: idx,
  color: item.settledColor,
  glitching: false,
}));

function pickDistinctFontIndex(exclude: Set<number>): number {
  const candidates: number[] = [];
  for (let i = 0; i < LOKI_22_FONTS.length; i++) {
    if (!exclude.has(i)) candidates.push(i);
  }
  return candidates[Math.floor(Math.random() * candidates.length)] ?? 0;
}

function generateFreshCombination(prev: LetterState[]): LetterState[] {
  const next: LetterState[] = [];
  for (let i = 0; i < LOKI_APRIO_LETTERS.length; i++) {
    const exclude = new Set<number>([prev[i].fontIndex]);
    if (i > 0) exclude.add(next[i - 1].fontIndex);
    const fontIndex = pickDistinctFontIndex(exclude);
    const color =
      LOKI_COLOR_POOL[(fontIndex + i) % LOKI_COLOR_POOL.length];
    next.push({ fontIndex, color, glitching: false });
  }
  return next;
}

export function LokiScrambleWord() {
  const { locale, reducedMotion } = usePortfolioPreferences();
  const [letters, setLetters] = useState<LetterState[]>(INITIAL_STATE);
  const stateRef = useRef<LetterState[]>(INITIAL_STATE);
  const timersRef = useRef<number[]>([]);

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
        setLetters((prev) =>
          LOKI_APRIO_LETTERS.map((_, idx) => {
            if (idx < lockCount) {
              return targetState[idx];
            }
            const exclude = new Set<number>([prev[idx].fontIndex]);
            const fontIndex = pickDistinctFontIndex(exclude);
            return {
              fontIndex,
              color: LOKI_COLOR_POOL[(step + idx) % LOKI_COLOR_POOL.length],
              glitching: true,
            };
          }),
        );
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

  // Periodically morph one random letter permanently to a new font from the 22-font pool
  useEffect(() => {
    if (reducedMotion) return;

    const interval = window.setInterval(() => {
      const targetIdx = Math.floor(Math.random() * LOKI_APRIO_LETTERS.length);

      setLetters((prev) => {
        const exclude = new Set<number>([prev[targetIdx].fontIndex]);
        if (targetIdx > 0) exclude.add(prev[targetIdx - 1].fontIndex);
        if (targetIdx < prev.length - 1) exclude.add(prev[targetIdx + 1].fontIndex);
        const newFontIdx = pickDistinctFontIndex(exclude);
        const newColor =
          LOKI_COLOR_POOL[(newFontIdx + targetIdx) % LOKI_COLOR_POOL.length];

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
    }, 2600);

    return () => window.clearInterval(interval);
  }, [reducedMotion]);

  return (
    <button
      type="button"
      onClick={runScramble}
      onMouseEnter={runScramble}
      data-testid="loki-aprio-word"
      aria-label={`APRIO. ${pickText(heroCopy.scrambleHint, locale)}`}
      title={pickText(heroCopy.scrambleHint, locale)}
      className="group inline-flex cursor-pointer items-baseline gap-0.5 rounded-sm text-left focus-visible:outline-2 focus-visible:outline-[#EE7D26]"
    >
      {LOKI_APRIO_LETTERS.map((spec, idx) => {
        const current = letters[idx];
        const fontSpec = LOKI_22_FONTS[current.fontIndex] ?? LOKI_22_FONTS[0];
        return (
          <span
            key={spec.char + idx}
            data-testid={`loki-letter-${idx}`}
            style={{
              fontFamily: fontSpec.fontVar,
              color: current.color,
              fontStyle: fontSpec.italic ? "italic" : "normal",
              transform: fontSpec.scale ? `scale(${fontSpec.scale})` : undefined,
              textShadow: current.glitching
                ? "1px 0 0 rgba(224,73,43,0.8), -1px 0 0 rgba(52,211,153,0.7)"
                : "0 0 18px rgba(238,125,38,0.18)",
            }}
            className="inline-flex h-[1.15em] w-[0.98em] select-none items-baseline justify-center text-5xl leading-none sm:text-7xl lg:text-[5.25rem]"
          >
            {spec.char}
          </span>
        );
      })}
    </button>
  );
}
