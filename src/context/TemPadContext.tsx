"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";

export type TemPadAppId = "ai-lab" | "terminal" | "files" | "dossier" | "config";

export type AiLabDemoId = "cacnet" | "sibi" | "rag";

interface TemPadContextValue {
  isOpen: boolean;
  isFullscreen: boolean;
  activeApp: TemPadAppId;
  activeDemo: AiLabDemoId;
  openTemPad: (app?: TemPadAppId, demo?: AiLabDemoId) => void;
  closeTemPad: () => void;
  toggleTemPad: () => void;
  toggleFullscreen: () => void;
  setActiveApp: (app: TemPadAppId) => void;
  setActiveDemo: (demo: AiLabDemoId) => void;
}

const TemPadContext = createContext<TemPadContextValue | null>(null);

export function TemPadProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [activeApp, setActiveApp] = useState<TemPadAppId>("ai-lab");
  const [activeDemo, setActiveDemo] = useState<AiLabDemoId>("cacnet");

  const openTemPad = useCallback((app?: TemPadAppId, demo?: AiLabDemoId) => {
    if (app) setActiveApp(app);
    if (demo) setActiveDemo(demo);
    setIsOpen(true);
  }, []);

  const closeTemPad = useCallback(() => {
    setIsOpen(false);
    setIsFullscreen(false);
  }, []);

  const toggleTemPad = useCallback(() => {
    setIsOpen((prev) => !prev);
  }, []);

  const toggleFullscreen = useCallback(() => {
    setIsFullscreen((prev) => !prev);
  }, []);

  const value = useMemo(
    () => ({
      isOpen,
      isFullscreen,
      activeApp,
      activeDemo,
      openTemPad,
      closeTemPad,
      toggleTemPad,
      toggleFullscreen,
      setActiveApp,
      setActiveDemo,
    }),
    [
      isOpen,
      isFullscreen,
      activeApp,
      activeDemo,
      openTemPad,
      closeTemPad,
      toggleTemPad,
      toggleFullscreen,
    ],
  );

  return (
    <TemPadContext.Provider value={value}>{children}</TemPadContext.Provider>
  );
}

export function useTemPad() {
  const ctx = useContext(TemPadContext);
  if (!ctx) {
    throw new Error("useTemPad must be used within TemPadProvider");
  }
  return ctx;
}
