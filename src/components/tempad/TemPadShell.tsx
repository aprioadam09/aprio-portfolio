"use client";

import { useEffect } from "react";
import {
  Cpu,
  FolderOpen,
  Maximize2,
  Minimize2,
  Settings,
  Terminal,
  User,
  X,
} from "lucide-react";
import { AiLabApp } from "@/components/tempad/AiLabApp";
import { ConfigApp } from "@/components/tempad/ConfigApp";
import { DossierApp } from "@/components/tempad/DossierApp";
import { FilesApp } from "@/components/tempad/FilesApp";
import { TerminalApp } from "@/components/tempad/TerminalApp";
import { usePortfolioPreferences } from "@/context/PortfolioPreferencesContext";
import { useTemPad, type TemPadAppId } from "@/context/TemPadContext";
import { pickText } from "@/data/i18n";
import { tempadCopy } from "@/data/projects";
import { playTempadSfx } from "@/lib/audio/tempadSynthSfx";
import { useBodyScrollLock } from "@/lib/hooks/useBodyScrollLock";
import { cn } from "@/lib/utils";

function AppIcon({ id }: { id: TemPadAppId }) {
  switch (id) {
    case "ai-lab":
      return <Cpu className="h-4 w-4" aria-hidden="true" />;
    case "terminal":
      return <Terminal className="h-4 w-4" aria-hidden="true" />;
    case "files":
      return <FolderOpen className="h-4 w-4" aria-hidden="true" />;
    case "dossier":
      return <User className="h-4 w-4" aria-hidden="true" />;
    case "config":
      return <Settings className="h-4 w-4" aria-hidden="true" />;
  }
}

export function TemPadShell() {
  const { locale, sfxEnabled } = usePortfolioPreferences();
  const {
    isOpen,
    isFullscreen,
    activeApp,
    closeTemPad,
    toggleFullscreen,
    setActiveApp,
  } = useTemPad();

  useBodyScrollLock(isOpen);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeTemPad();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, closeTemPad]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="tempad-os-title"
      data-testid="tempad-os-modal"
      data-fullscreen={isFullscreen ? "true" : "false"}
      onClick={closeTemPad}
      className={cn(
        "fixed inset-0 z-50 flex items-center justify-center bg-[#14100C]/85 backdrop-blur-xs",
        isFullscreen ? "p-0" : "p-3 sm:p-6",
      )}
    >
      <div
        onClick={(event) => event.stopPropagation()}
        className={cn(
          "flex flex-col overflow-hidden border-2 border-[#EE7D26] bg-[#1C1611] shadow-[0_24px_80px_rgba(0,0,0,0.85)]",
          isFullscreen
            ? "h-dvh w-screen rounded-none"
            : "h-[min(86dvh,700px)] w-full max-w-5xl rounded-xl",
        )}
      >
        {/* Top TemPad Hardware Bezel Bar */}
        <div className="flex items-center justify-between gap-3 border-b border-[#3A2D22] bg-[#14100C] px-4 py-3">
          <div className="flex items-center gap-2.5">
            <span
              className="h-2.5 w-2.5 rounded-full bg-[#34D399]"
              aria-hidden="true"
            />
            <h2
              id="tempad-os-title"
              className="font-mono text-xs font-bold tracking-[0.2em] text-[#EE7D26]"
            >
              {tempadCopy.title}
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                playTempadSfx("click", sfxEnabled);
                toggleFullscreen();
              }}
              data-testid="tempad-fullscreen-toggle"
              className="inline-flex min-h-8 items-center gap-1.5 rounded-sm border border-[#3A2D22] bg-[#1C1611] px-2.5 font-mono text-[11px] text-[#F3EAD9] hover:border-[#EE7D26]"
            >
              {isFullscreen ? (
                <Minimize2 className="h-3.5 w-3.5 text-[#EE7D26]" aria-hidden="true" />
              ) : (
                <Maximize2 className="h-3.5 w-3.5 text-[#EE7D26]" aria-hidden="true" />
              )}
              <span className="hidden sm:inline">
                {isFullscreen
                  ? pickText(tempadCopy.fullscreenOff, locale)
                  : pickText(tempadCopy.fullscreenOn, locale)}
              </span>
            </button>

            <button
              type="button"
              onClick={() => {
                playTempadSfx("click", sfxEnabled);
                closeTemPad();
              }}
              data-testid="tempad-close-btn"
              aria-label={pickText(tempadCopy.close, locale)}
              className="flex h-8 w-8 items-center justify-center rounded-sm border border-[#3A2D22] bg-[#1C1611] text-[#F3EAD9] hover:border-[#EE7D26]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Main TemPad Body: Left App Rail + Active App Viewport */}
        <div className="flex min-h-0 flex-1 flex-col md:flex-row">
          <nav
            aria-label="TemPad OS apps"
            className="tva-slim-scroll flex shrink-0 gap-1 overflow-x-auto border-b border-[#3A2D22] bg-[#14100C]/70 p-2 md:w-44 md:flex-col md:border-r md:border-b-0"
          >
            {tempadCopy.apps.map((app) => {
              const selected = activeApp === app.id;
              return (
                <button
                  key={app.id}
                  type="button"
                  data-testid={`tempad-nav-${app.id}`}
                  onClick={() => {
                    playTempadSfx("click", sfxEnabled);
                    setActiveApp(app.id);
                  }}
                  className={cn(
                    "flex min-h-9 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-sm border px-2.5 font-mono text-[11px] font-bold tracking-wider transition-colors md:min-h-10 md:w-full md:gap-2 md:px-3 md:text-xs",
                    selected
                      ? "border-[#EE7D26] bg-[#EE7D26] text-[#14100C]"
                      : "border-transparent text-[#B3A38E] hover:border-[#3A2D22] hover:bg-[#1C1611] hover:text-[#F3EAD9]",
                  )}
                >
                  <AppIcon id={app.id} />
                  <span>{pickText(app.label, locale)}</span>
                </button>
              );
            })}
          </nav>

          <div className="flex min-h-0 flex-1 flex-col overflow-y-auto p-4 sm:p-5">
            {activeApp === "ai-lab" && <AiLabApp />}
            {activeApp === "terminal" && <TerminalApp />}
            {activeApp === "files" && <FilesApp />}
            {activeApp === "dossier" && <DossierApp />}
            {activeApp === "config" && <ConfigApp />}
          </div>
        </div>
      </div>
    </div>
  );
}
