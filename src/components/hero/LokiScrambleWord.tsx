"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { usePortfolioPreferences } from "@/context/PortfolioPreferencesContext";
import {
  LOKI_APRIO_LETTERS,
  LOKI_SCRAMBLE_POOL,
  heroCopy,
} from "@/data/hero";
import { pickText } from "@/data/i18n";

interface LetterState {
  fontVar: string;
  color: string;
  italic: boolean;
  glitching: boolean;
}

const SETTLED_STATE: LetterState[] = LOKI_APRIO_LETTERS.map((item) => ({
  fontVar: item.settledFontVar,
  color: item.settledColor,
  italic: Boolean(item.settledItalic),
  glitching: false,
}));

export function LokiScrambleWord() {
  const { locale, reducedMotion } = usePortfolioPreferences();
  const [letters, setLetters] = useState<LetterState[]>(SETTLED_STATE);
  const timersRef = useRef<number[]>([]);

  const clearAllTimers = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  }, []);

  const runScramble = useCallback(() => {
    if (reducedMotion) {
      setLetters(SETTLED_STATE);
      return;
    }

    clearAllTimers();

    // Stepped quadratic deceleration: 10 frames from 75ms up to 310ms
    const steps = 10;
    let elapsed = 0;

    for (let step = 0; step < steps; step++) {
      const delay = Math.round(75 + (step / steps) * (step / steps) * 235);
      elapsed += delay;

      const timerId = window.setTimeout(() => {
        const lockCount = Math.max(0, step - 4);
        setLetters(
          LOKI_APRIO_LETTERS.map((spec, idx) => {
            if (idx < lockCount) {
              return SETTLED_STATE[idx];
            }
            const nextFont =
              LOKI_SCRAMBLE_POOL[(step * 3 + idx * 2) % LOKI_SCRAMBLE_POOL.length];
            return {
              fontVar: nextFont,
              color: idx % 2 === 0 ? "#F3A01E" : "#F3EAD9",
              italic: nextFont === "var(--font-playfair)",
              glitching: true,
            };
          }),
        );
      }, elapsed);

      timersRef.current.push(timerId);
    }

    const settleId = window.setTimeout(() => {
      setLetters(SETTLED_STATE);
    }, elapsed + 140);
    timersRef.current.push(settleId);
  }, [clearAllTimers, reducedMotion]);

  useEffect(() => {
    runScramble();
    return clearAllTimers;
  }, [runScramble, clearAllTimers]);

  useEffect(() => {
    if (reducedMotion) return;

    const interval = window.setInterval(() => {
      const targetIdx = Math.floor(Math.random() * LOKI_APRIO_LETTERS.length);
      const altPool = LOKI_SCRAMBLE_POOL.filter(
        (f) => f !== LOKI_APRIO_LETTERS[targetIdx].settledFontVar,
      );
      const altFont = altPool[Math.floor(Math.random() * altPool.length)];

      setLetters((prev) =>
        prev.map((item, idx) =>
          idx === targetIdx
            ? { ...item, fontVar: altFont, glitching: true }
            : item,
        ),
      );

      const snapId = window.setTimeout(() => {
        setLetters((prev) =>
          prev.map((item, idx) =>
            idx === targetIdx ? SETTLED_STATE[idx] : item,
          ),
        );
      }, 280);
      timersRef.current.push(snapId);
    }, 3800);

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
        return (
          <span
            key={spec.char + idx}
            data-testid={`loki-letter-${idx}`}
            style={{
              fontFamily: current.fontVar,
              color: current.color,
              fontStyle: current.italic ? "italic" : "normal",
              textShadow: current.glitching
                ? "1px 0 0 rgba(224,73,43,0.75), -1px 0 0 rgba(52,211,153,0.65)"
                : "0 0 18px rgba(238,125,38,0.18)",
            }}
            className="inline-flex h-[1.15em] w-[0.96em] select-none items-baseline justify-center text-5xl leading-none sm:text-7xl lg:text-[5.25rem]"
          >
            {spec.char}
          </span>
        );
      })}
    </button>
  );
}
