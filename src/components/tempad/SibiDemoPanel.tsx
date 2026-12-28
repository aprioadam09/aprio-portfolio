"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Camera, CameraOff, Copy, Delete, Loader2, Trash2 } from "lucide-react";
import { ModelConfirmModal } from "@/components/tempad/ModelConfirmModal";
import { usePortfolioPreferences } from "@/context/PortfolioPreferencesContext";
import {
  isSibiLoaded,
  loadSibiModel,
  recognizeSibiVideoFrame,
} from "@/lib/ai/sibiMediaPipeEngine";

export function SibiDemoPanel() {
  const { locale } = usePortfolioPreferences();
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [cameraActive, setCameraActive] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [threshold, setThreshold] = useState(0.55);
  const [prediction, setPrediction] = useState({
    gesture: "-",
    confidence: 0,
    latencyMs: 0,
  });
  const [sentence, setSentence] = useState("");

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const rafRef = useRef<number | null>(null);
  const lastGestureRef = useRef("");
  const streakRef = useRef(0);
  const lastAppendTimeRef = useRef(0);
  const thresholdRef = useRef(threshold);

  useEffect(() => {
    thresholdRef.current = threshold;
  }, [threshold]);

  const stopCamera = useCallback(() => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
    setCameraActive(false);
  }, []);

  useEffect(() => {
    return () => stopCamera();
  }, [stopCamera]);

  const startLoop = useCallback(() => {
    const tick = async () => {
      const video = videoRef.current;
      if (!video || !streamRef.current) return;
      if (video.readyState >= 2) {
        try {
          const res = await recognizeSibiVideoFrame(video, performance.now());
          if (res.gesture && res.confidence >= thresholdRef.current) {
            setPrediction(res);
            if (res.gesture === lastGestureRef.current) {
              streakRef.current += 1;
            } else {
              lastGestureRef.current = res.gesture;
              streakRef.current = 1;
            }
            const now = performance.now();
            if (streakRef.current >= 4 && now - lastAppendTimeRef.current > 1100) {
              setSentence((prev) => (prev + res.gesture).slice(-32));
              lastAppendTimeRef.current = now;
              streakRef.current = 0;
            }
          } else {
            setPrediction({
              gesture: "-",
              confidence: res.confidence,
              latencyMs: res.latencyMs,
            });
          }
        } catch {
          // Skip transient frame error
        }
      }
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
  }, []);

  const startSibiSession = async () => {
    setLoading(true);
    setError(null);
    try {
      await loadSibiModel();
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "user", width: { ideal: 640 }, height: { ideal: 480 } },
        audio: false,
      });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play();
      }
      setCameraActive(true);
      startLoop();
    } catch (err) {
      stopCamera();
      setError(
        err instanceof Error
          ? err.message
          : "Camera permission denied or MediaPipe failed to initialize.",
      );
    } finally {
      setLoading(false);
    }
  };

  const handleToggleCamera = () => {
    if (cameraActive) {
      stopCamera();
      return;
    }
    if (isSibiLoaded()) {
      void startSibiSession();
    } else {
      setConfirmOpen(true);
    }
  };

  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1.15fr_0.85fr]">
      <div className="flex flex-col gap-2.5 rounded-sm border border-[#3A2D22] bg-[#14100C] p-3">
        <div className="relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden rounded-xs border border-[#3A2D22] bg-[#111520]">
          <video
            ref={videoRef}
            playsInline
            muted
            className="h-full w-full -scale-x-100 object-cover"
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

        <button
          type="button"
          disabled={loading}
          onClick={handleToggleCamera}
          data-testid="sibi-start-btn"
          className="inline-flex min-h-9 items-center justify-center gap-1.5 rounded-xs bg-[#EE7D26] px-3 font-mono text-[11px] font-bold tracking-wider text-[#14100C] hover:bg-[#F3A01E] disabled:opacity-50"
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
      </div>

      <div className="flex flex-col justify-between gap-3 rounded-sm border border-[#3A2D22] bg-[#14100C] p-4">
        <div className="space-y-3">
          <div>
            <p className="font-mono text-[10px] tracking-widest text-[#EE7D26]">
              LAB-02 // MEDIAPIPE GESTURE (.TASK 8.1 MB)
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
