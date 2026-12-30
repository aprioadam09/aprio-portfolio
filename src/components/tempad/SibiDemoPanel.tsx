"use client";

import {
  Camera,
  CameraOff,
  Copy,
  Delete,
  Loader2,
  SwitchCamera,
  Trash2,
} from "lucide-react";
import { ModelConfirmModal } from "@/components/tempad/ModelConfirmModal";
import { usePortfolioPreferences } from "@/context/PortfolioPreferencesContext";
import { useSibiController } from "@/lib/hooks/useSibiController";
import { cn } from "@/lib/utils";

export function SibiDemoPanel() {
  const { locale } = usePortfolioPreferences();
  const {
    confirmOpen,
    setConfirmOpen,
    loading,
    cameraActive,
    facingMode,
    canSwitchCamera,
    error,
    threshold,
    setThreshold,
    prediction,
    sentence,
    setSentence,
    videoRef,
    startSibiSession,
    handleToggleCamera,
    handleSwitchCamera,
  } = useSibiController();

  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1.15fr_0.85fr]">
      <div className="flex flex-col gap-2.5 rounded-sm border border-[#3A2D22] bg-[#14100C] p-3">
        <div className="relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden rounded-xs border border-[#3A2D22] bg-[#111520]">
          <video
            ref={videoRef}
            playsInline
            muted
            className={cn(
              "h-full w-full object-cover",
              facingMode === "user" && "-scale-x-100",
            )}
          />
          {!cameraActive && (
            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-2 text-center font-mono text-xs text-[#B3A38E]">
              <Camera className="h-8 w-8 text-[#EE7D26]/70" aria-hidden="true" />
              <span>
                {locale === "id"
                  ? "Kamera standby · 100% lokal di browser"
                  : "Camera standby · 100% local in-browser"}
              </span>
            </div>
          )}
          {cameraActive && (
            <div className="absolute top-2 left-2 rounded-xs border border-[#34D399]/50 bg-[#14100C]/85 px-2.5 py-1 font-mono text-xs text-[#34D399]">
              {`${prediction.gesture} · ${(prediction.confidence * 100).toFixed(0)}% · ${prediction.latencyMs}ms`}
            </div>
          )}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            disabled={loading}
            onClick={handleToggleCamera}
            data-testid="sibi-start-btn"
            className="inline-flex min-h-9 flex-1 items-center justify-center gap-1.5 rounded-xs bg-[#EE7D26] px-3 font-mono text-[11px] font-bold tracking-wider text-[#14100C] hover:bg-[#F3A01E] disabled:opacity-50"
          >
            {loading ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
            ) : cameraActive ? (
              <CameraOff className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <Camera className="h-3.5 w-3.5" aria-hidden="true" />
            )}
            <span>
              {loading
                ? locale === "id"
                  ? "Memuat MediaPipe..."
                  : "Loading MediaPipe..."
                : cameraActive
                  ? locale === "id"
                    ? "Matikan Kamera"
                    : "Stop Camera"
                  : locale === "id"
                    ? "Aktifkan Kamera SIBI"
                    : "Start SIBI Camera"}
            </span>
          </button>

          {canSwitchCamera && (
            <button
              type="button"
              disabled={loading}
              onClick={handleSwitchCamera}
              data-testid="sibi-switch-camera"
              aria-label={
                facingMode === "user"
                  ? locale === "id"
                    ? "Tukar ke kamera belakang"
                    : "Switch to rear camera"
                  : locale === "id"
                    ? "Tukar ke kamera depan"
                    : "Switch to front camera"
              }
              className="inline-flex min-h-9 shrink-0 items-center gap-1.5 rounded-xs border border-[#3A2D22] bg-[#1C1611] px-2.5 font-mono text-[11px] whitespace-nowrap text-[#F3EAD9] hover:border-[#EE7D26] disabled:opacity-50"
            >
              <SwitchCamera
                className="h-3.5 w-3.5 text-[#EE7D26]"
                aria-hidden="true"
              />
              <span>
                {facingMode === "user"
                  ? locale === "id"
                    ? "Belakang"
                    : "Rear"
                  : locale === "id"
                    ? "Depan"
                    : "Front"}
              </span>
            </button>
          )}
        </div>
      </div>

      <div className="flex flex-col justify-between gap-3 rounded-sm border border-[#3A2D22] bg-[#14100C] p-4">
        <div className="space-y-3">
          <div>
            <p className="font-mono text-[10px] tracking-widest text-[#EE7D26]">
              {`LAB-02 // MEDIAPIPE GESTURE (.TASK 8.1 MB)`}
            </p>
            <h3 className="mt-1 font-display text-2xl text-[#F3EAD9]">
              SIBI Sign Language Detector
            </h3>
          </div>

          {error && (
            <p className="rounded-xs border border-[#E0492B]/60 bg-[#E0492B]/10 p-2 font-mono text-[11px] text-[#E0492B]">
              {error}
            </p>
          )}

          <div className="space-y-1">
            <div className="flex justify-between font-mono text-[10px] text-[#B3A38E]">
              <span>CONFIDENCE THRESHOLD</span>
              <span className="tabular-nums text-[#F3A01E]">
                {`${Math.round(threshold * 100)}%`}
              </span>
            </div>
            <input
              type="range"
              min={0.4}
              max={0.9}
              step={0.05}
              value={threshold}
              onChange={(e) => setThreshold(Number(e.target.value))}
              className="w-full accent-[#EE7D26]"
            />
          </div>

          <div className="rounded-xs border border-[#3A2D22] bg-[#1C1611] p-3">
            <p className="font-mono text-[10px] text-[#B3A38E]">
              SENTENCE BUILDER (A-Z)
            </p>
            <p
              data-testid="sibi-sentence-output"
              className="mt-1 min-h-7 font-mono text-base font-bold tracking-widest text-[#F3EAD9]"
            >
              {sentence || "_"}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setSentence((s) => `${s} `)}
            className="min-h-8 flex-1 rounded-xs border border-[#3A2D22] bg-[#1C1611] px-2 font-mono text-[10px] text-[#F3EAD9] hover:border-[#EE7D26]"
          >
            SPACE
          </button>
          <button
            type="button"
            onClick={() => setSentence((s) => s.slice(0, -1))}
            aria-label="Backspace"
            className="inline-flex min-h-8 items-center justify-center rounded-xs border border-[#3A2D22] bg-[#1C1611] px-2.5 text-[#F3EAD9] hover:border-[#EE7D26]"
          >
            <Delete className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => setSentence("")}
            aria-label="Clear sentence"
            className="inline-flex min-h-8 items-center justify-center rounded-xs border border-[#3A2D22] bg-[#1C1611] px-2.5 text-[#E0492B] hover:border-[#E0492B]"
          >
            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => navigator.clipboard?.writeText(sentence)}
            aria-label="Copy sentence"
            className="inline-flex min-h-8 items-center justify-center rounded-xs border border-[#3A2D22] bg-[#1C1611] px-2.5 text-[#34D399] hover:border-[#34D399]"
          >
            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>

      <ModelConfirmModal
        open={confirmOpen}
        modelName="SIBI MediaPipe Gesture Recognizer"
        fileName="sibi-gesture-recognizer.task"
        sizeLabel="8.1 MB"
        onCancel={() => setConfirmOpen(false)}
        onConfirm={() => {
          setConfirmOpen(false);
          void startSibiSession();
        }}
      />
    </div>
  );
}
