"use client";

import { useEffect, useState } from "react";
import {
  Globe,
  Monitor,
  Music,
  Pause,
  Play,
  Volume2,
  VolumeX,
} from "lucide-react";
import { usePortfolioPreferences } from "@/context/PortfolioPreferencesContext";
import { SOUNDTRACK_LIST, useSoundtrack } from "@/context/SoundtrackContext";
import { pickText, shellCopy } from "@/data/i18n";
import { playTempadSfx } from "@/lib/audio/tempadSynthSfx";

export function ConfigApp() {
  const { locale, crtFx, sfxEnabled, toggleLocale, toggleCrtFx, toggleSfx } =
    usePortfolioPreferences();
  const { isPlaying, trackIndex, volume, isMuted, selectTrack, togglePlay } =
    useSoundtrack();

  const [diag, setDiag] = useState({
    wasm: false,
    webgl: false,
    camera: false,
  });

  useEffect(() => {
    const wasm = typeof WebAssembly === "object";
    let webgl = false;
    try {
      const canvas = document.createElement("canvas");
      webgl = Boolean(
        canvas.getContext("webgl2") || canvas.getContext("webgl"),
      );
    } catch {
      webgl = false;
    }
    const camera = Boolean(navigator.mediaDevices?.getUserMedia);
    setDiag({ wasm, webgl, camera });
  }, []);

  return (
    <div data-testid="tempad-app-config" className="space-y-4">
      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
        <button
          type="button"
          onClick={() => {
            playTempadSfx("click", sfxEnabled);
            toggleCrtFx();
          }}
          data-testid="crt-toggle"
          aria-pressed={crtFx}
          className="flex min-h-12 items-center justify-between rounded-sm border border-[#3A2D22] bg-[#14100C] px-3.5 font-mono text-xs text-[#F3EAD9] hover:border-[#EE7D26]"
        >
          <span className="flex items-center gap-2">
            <Monitor className="h-4 w-4 text-[#EE7D26]" aria-hidden="true" />
            <span>{pickText(shellCopy.crtLabel, locale)}</span>
          </span>
          <span className="font-bold text-[#EE7D26]">
            {crtFx ? "ON" : "OFF"}
          </span>
        </button>

        <button
          type="button"
          onClick={() => {
            const next = !sfxEnabled;
            toggleSfx();
            if (next) playTempadSfx("confirm", true);
          }}
          data-testid="sfx-toggle"
          aria-pressed={sfxEnabled}
          className="flex min-h-12 items-center justify-between rounded-sm border border-[#3A2D22] bg-[#14100C] px-3.5 font-mono text-xs text-[#F3EAD9] hover:border-[#EE7D26]"
        >
          <span className="flex items-center gap-2">
            {sfxEnabled ? (
              <Volume2 className="h-4 w-4 text-[#34D399]" aria-hidden="true" />
            ) : (
              <VolumeX className="h-4 w-4 text-[#B3A38E]" aria-hidden="true" />
            )}
            <span>SFX</span>
          </span>
          <span className="font-bold text-[#EE7D26]">
            {sfxEnabled ? "ON" : "OFF"}
          </span>
        </button>

        <button
          type="button"
          onClick={() => {
            playTempadSfx("click", sfxEnabled);
            toggleLocale();
          }}
          className="flex min-h-12 items-center justify-between rounded-sm border border-[#3A2D22] bg-[#14100C] px-3.5 font-mono text-xs text-[#F3EAD9] hover:border-[#EE7D26]"
        >
          <span className="flex items-center gap-2">
            <Globe className="h-4 w-4 text-[#EE7D26]" aria-hidden="true" />
            <span>{locale === "id" ? "Bahasa" : "Language"}</span>
          </span>
          <span className="font-bold text-[#EE7D26]">
            {locale.toUpperCase()}
          </span>
        </button>
      </div>

      {/* Synced Global Background Soundtrack Selector */}
      <div className="rounded-sm border border-[#3A2D22] bg-[#14100C] p-4">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 font-mono text-xs font-bold tracking-wider text-[#EE7D26]">
            <Music className="h-4 w-4" aria-hidden="true" />
            <span>LOKI / TVA BACKGROUND SOUNDTRACK</span>
          </div>
          <span className="font-mono text-[10px] text-[#B3A38E]">
            {isMuted ? "MUTED" : `VOL ${volume}%`}
          </span>
        </div>

        <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
          {SOUNDTRACK_LIST.map((track, idx) => {
            const active = trackIndex === idx && isPlaying;
            return (
              <button
                key={track.id}
                type="button"
                onClick={() => {
                  playTempadSfx("click", sfxEnabled);
                  if (trackIndex === idx) togglePlay();
                  else selectTrack(idx);
                }}
                className="flex min-h-10 items-center justify-between rounded-xs border border-[#3A2D22] bg-[#1C1611] px-3 font-mono text-[11px] text-[#F3EAD9] hover:border-[#EE7D26]"
              >
                <span className="truncate">{track.title}</span>
                {active ? (
                  <Pause className="h-3.5 w-3.5 text-[#34D399]" aria-hidden="true" />
                ) : (
                  <Play className="h-3.5 w-3.5 text-[#EE7D26]" aria-hidden="true" />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Browser AI Runtime Diagnostics */}
      <div className="grid grid-cols-3 gap-2 font-mono text-[11px]">
        {[
          { label: "WASM", ok: diag.wasm },
          { label: "WEBGL", ok: diag.webgl },
          { label: "CAMERA API", ok: diag.camera },
        ].map((item) => (
          <div
            key={item.label}
            className="flex items-center justify-between rounded-sm border border-[#3A2D22] bg-[#14100C] px-3 py-2"
          >
            <span className="text-[#B3A38E]">{item.label}</span>
            <span className={item.ok ? "text-[#34D399]" : "text-[#E0492B]"}>
              {item.ok ? "READY" : "N/A"}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
