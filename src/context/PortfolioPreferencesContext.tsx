"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { ClientPreferences, Locale } from "@/types/portfolio";

const STORAGE_KEY = "aat_chronicle_prefs_v2";

const DEFAULT_PREFERENCES: ClientPreferences = {
  locale: "en",
  crtFx: true,
  sfxEnabled: false,
  chronoMinimized: true,
};

interface PortfolioPreferencesContextValue extends ClientPreferences {
  hydrated: boolean;
  reducedMotion: boolean;
  setLocale: (locale: Locale) => void;
  toggleLocale: () => void;
  toggleCrtFx: () => void;
  toggleSfx: () => void;
  toggleChronoMinimized: () => void;
}

const PortfolioPreferencesContext =
  createContext<PortfolioPreferencesContextValue | null>(null);

export function PortfolioPreferencesProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [prefs, setPrefs] = useState<ClientPreferences>(DEFAULT_PREFERENCES);
  const [hydrated, setHydrated] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const prefersReduced = media.matches;
    setReducedMotion(prefersReduced);

    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<ClientPreferences>;
        setPrefs({
          locale: parsed.locale === "id" ? "id" : "en",
          crtFx: prefersReduced ? false : parsed.crtFx ?? true,
          sfxEnabled: Boolean(parsed.sfxEnabled),
          chronoMinimized:
            typeof parsed.chronoMinimized === "boolean"
              ? parsed.chronoMinimized
              : true,
        });
      } else if (prefersReduced) {
        setPrefs((prev) => ({ ...prev, crtFx: false }));
      }
    } catch {
      if (prefersReduced) {
        setPrefs((prev) => ({ ...prev, crtFx: false }));
      }
    }

    setHydrated(true);

    const onMotionChange = (event: MediaQueryListEvent) => {
      setReducedMotion(event.matches);
      if (event.matches) {
        setPrefs((prev) => ({ ...prev, crtFx: false }));
      }
    };
    media.addEventListener("change", onMotionChange);
    return () => media.removeEventListener("change", onMotionChange);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    document.documentElement.lang = prefs.locale;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs));
    } catch {
      // Ignore storage quota or private-mode restrictions
    }
  }, [prefs, hydrated]);

  const setLocale = useCallback((locale: Locale) => {
    setPrefs((prev) => ({ ...prev, locale }));
  }, []);

  const toggleLocale = useCallback(() => {
    setPrefs((prev) => ({
      ...prev,
      locale: prev.locale === "en" ? "id" : "en",
    }));
  }, []);

  const toggleCrtFx = useCallback(() => {
    setPrefs((prev) => ({ ...prev, crtFx: !prev.crtFx }));
  }, []);

  const toggleSfx = useCallback(() => {
    setPrefs((prev) => ({ ...prev, sfxEnabled: !prev.sfxEnabled }));
  }, []);

  const toggleChronoMinimized = useCallback(() => {
    setPrefs((prev) => ({ ...prev, chronoMinimized: !prev.chronoMinimized }));
  }, []);

  const value = useMemo(
    () => ({
      ...prefs,
      hydrated,
      reducedMotion,
      setLocale,
      toggleLocale,
      toggleCrtFx,
      toggleSfx,
      toggleChronoMinimized,
    }),
    [
      prefs,
      hydrated,
      reducedMotion,
      setLocale,
      toggleLocale,
      toggleCrtFx,
      toggleSfx,
      toggleChronoMinimized,
    ],
  );

  return (
    <PortfolioPreferencesContext.Provider value={value}>
      {children}
    </PortfolioPreferencesContext.Provider>
  );
}

export function usePortfolioPreferences() {
  const ctx = useContext(PortfolioPreferencesContext);
  if (!ctx) {
    throw new Error(
      "usePortfolioPreferences must be used within PortfolioPreferencesProvider",
    );
  }
  return ctx;
}
