"use client";

import {
  Camera,
  CameraOff,
  Cpu,
  Download,
  Eye,
  EyeOff,
  Image as ImageIcon,
  Loader2,
  SwitchCamera,
  Upload,
} from "lucide-react";
import { ModelConfirmModal } from "@/components/tempad/ModelConfirmModal";
import { usePortfolioPreferences } from "@/context/PortfolioPreferencesContext";
import { useCacnetController } from "@/lib/hooks/useCacnetController";
import { cn } from "@/lib/utils";

export function CacnetDemoPanel() {
  const { locale } = usePortfolioPreferences();
  const {
    mode,
    setMode,
    facingMode,
    canSwitchCamera,
    showHeatmap,
    setShowHeatmap,
    confirmOpen,
    setConfirmOpen,
    loading,
    cameraActive,
    error,
    result,
    canvasRef,
    videoRef,
    stopCamera,
    handleRunPhoto,
    handleToggleCamera,
    handleSwitchCamera,
    handleUpload,
    handleDownloadCrop,
    confirmDownloadAndRun,
  } = useCacnetController();

  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1.15fr_0.85fr]">
      <div className="flex flex-col gap-2.5 rounded-sm border border-[#3A2D22] bg-[#14100C] p-3">
        <div className="flex items-center justify-between gap-2">
          <div className="flex gap-1.5">
            <button
              type="button"
              data-testid="cacnet-mode-photo"
              onClick={() => {
                stopCamera();
                setMode("photo");
              }}
              className={cn(
                "inline-flex min-h-7 items-center gap-1 rounded-xs border px-2.5 font-mono text-[10px] font-bold transition-colors",
                mode === "photo"
                  ? "border-[#EE7D26] bg-[#EE7D26] text-[#14100C]"
                  : "border-[#3A2D22] bg-[#1C1611] text-[#B3A38E] hover:text-[#F3EAD9]",
              )}
            >
              <ImageIcon className="h-3 w-3" aria-hidden="true" />
              <span>{locale === "id" ? "Foto / Upload" : "Photo / Upload"}</span>
            </button>
            <button
              type="button"
              data-testid="cacnet-mode-camera"
              onClick={() => setMode("camera")}
              className={cn(
                "inline-flex min-h-7 items-center gap-1 rounded-xs border px-2.5 font-mono text-[10px] font-bold transition-colors",
                mode === "camera"
                  ? "border-[#EE7D26] bg-[#EE7D26] text-[#14100C]"
                  : "border-[#3A2D22] bg-[#1C1611] text-[#B3A38E] hover:text-[#F3EAD9]",
              )}
            >
              <Camera className="h-3 w-3" aria-hidden="true" />
              <span>{locale === "id" ? "Live Kamera" : "Live Camera"}</span>
            </button>
          </div>

          <button
            type="button"
            onClick={() => setShowHeatmap((v) => !v)}
            className="inline-flex min-h-7 items-center gap-1 rounded-xs border border-[#3A2D22] bg-[#1C1611] px-2 font-mono text-[10px] text-[#B3A38E] hover:border-[#EE7D26] hover:text-[#F3EAD9]"
          >
            {showHeatmap ? (
              <Eye className="h-3 w-3 text-[#34D399]" aria-hidden="true" />
            ) : (
              <EyeOff className="h-3 w-3" aria-hidden="true" />
            )}
            <span>KCM</span>
          </button>
        </div>

        <div className="relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden rounded-xs border border-[#3A2D22] bg-[#111520]">
          <video ref={videoRef} playsInline muted className="hidden" />
          <canvas
            ref={canvasRef}
            data-testid="cacnet-canvas"
            className="max-h-full max-w-full object-contain"
          />
          {mode === "camera" && !cameraActive && (
            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-2 font-mono text-xs text-[#B3A38E]">
              <Camera className="h-8 w-8 text-[#EE7D26]/70" aria-hidden="true" />
              <span>
                {locale === "id"
                  ? "Klik Aktifkan Kamera untuk auto-crop real-time"
                  : "Click Start Camera for live real-time auto-crop"}
              </span>
            </div>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {mode === "photo" ? (
            <>
              <button
                type="button"
                disabled={loading}
                onClick={handleRunPhoto}
                data-testid="cacnet-run-btn"
                className="inline-flex min-h-9 flex-1 items-center justify-center gap-1.5 rounded-xs bg-[#EE7D26] px-3 font-mono text-[11px] font-bold tracking-wider text-[#14100C] hover:bg-[#F3A01E] disabled:opacity-50"
              >
                {loading ? (
                  <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                ) : (
                  <Cpu className="h-3.5 w-3.5" aria-hidden="true" />
                )}
                <span>
                  {loading
                    ? locale === "id"
                      ? "Menjalankan ONNX..."
                      : "Running ONNX..."
                    : locale === "id"
                      ? "Jalankan CACNet ONNX"
                      : "Run CACNet ONNX"}
                </span>
              </button>
              <label className="inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-xs border border-[#3A2D22] bg-[#1C1611] px-3 font-mono text-[11px] text-[#F3EAD9] hover:border-[#EE7D26]">
                <Upload className="h-3.5 w-3.5 text-[#EE7D26]" aria-hidden="true" />
                <span>{locale === "id" ? "Unggah Foto" : "Upload"}</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleUpload}
                  className="sr-only"
                />
              </label>
            </>
          ) : (
            <div className="flex w-full items-center gap-2">
              <button
                type="button"
                disabled={loading}
                onClick={handleToggleCamera}
                data-testid="cacnet-camera-toggle"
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
                      ? "Memuat ONNX..."
                      : "Loading ONNX..."
                    : cameraActive
                      ? locale === "id"
                        ? "Matikan Kamera"
                        : "Stop Camera"
                      : locale === "id"
                        ? "Aktifkan Kamera Real-Time"
                        : "Start Live Camera"}
                </span>
              </button>

              {canSwitchCamera && (
                <button
                  type="button"
                  disabled={loading}
                  onClick={handleSwitchCamera}
                  data-testid="cacnet-switch-camera"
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
          )}
        </div>
      </div>

      <div className="flex flex-col justify-between gap-3 rounded-sm border border-[#3A2D22] bg-[#14100C] p-4">
        <div>
          <p className="font-mono text-[10px] tracking-widest text-[#EE7D26]">
            {`LAB-01 // MOBILENETV2 ONNX (20.6 MB)`}
          </p>
          <h3 className="mt-1 font-display text-2xl text-[#F3EAD9]">
            Lightweight CACNet Auto-Crop
          </h3>
          <p className="mt-1.5 text-xs leading-relaxed text-[#B3A38E]">
            {locale === "id"
              ? "Prediksi kotak crop komposisi terbaik dan heatmap KCM dari foto atau live webcam 100% di browser."
              : "Predicts optimal composition crop boxes and KCM heatmaps from photos or live webcam 100% in your browser."}
          </p>

          {error && (
            <p className="mt-3 rounded-xs border border-[#E0492B]/60 bg-[#E0492B]/10 p-2 font-mono text-[11px] text-[#E0492B]">
              {error}
            </p>
          )}

          {result ? (
            <div className="mt-4 space-y-2.5">
              <div className="flex items-center justify-between rounded-xs border border-[#34D399]/40 bg-[#1C1611] px-3 py-2 font-mono text-xs">
                <span className="font-bold text-[#34D399]">{result.topClass}</span>
                <span className="tabular-nums text-[#F3EAD9]">
                  {`${(result.confidence * 100).toFixed(1)}% · ${result.latencyMs}ms`}
                </span>
              </div>

              <div className="space-y-1.5">
                {result.topScores.map((s) => (
                  <div key={s.label} className="space-y-0.5 font-mono text-[10px]">
                    <div className="flex justify-between text-[#B3A38E]">
                      <span>{s.label}</span>
                      <span className="tabular-nums">{`${(s.confidence * 100).toFixed(1)}%`}</span>
                    </div>
                    <div className="h-1.5 w-full overflow-hidden rounded-xs bg-[#1C1611]">
                      <div
                        className="h-full bg-[#EE7D26]"
                        style={{ width: `${Math.round(s.confidence * 100)}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="mt-4 rounded-xs border border-[#3A2D22] bg-[#1C1611] p-3 font-mono text-[11px] text-[#B3A38E]">
              {locale === "id"
                ? "Pilih Foto atau Live Kamera lalu klik tombol jalankan untuk mengonfirmasi unduhan model (20.6 MB)."
                : "Pick Photo or Live Camera, then click Run to confirm the 20.6 MB ONNX model download."}
            </div>
          )}
        </div>

        {result && (
          <button
            type="button"
            onClick={handleDownloadCrop}
            className="inline-flex min-h-9 items-center justify-center gap-1.5 rounded-xs border border-[#EE7D26] bg-[#1C1611] px-3 font-mono text-[11px] font-bold text-[#EE7D26] hover:bg-[#EE7D26] hover:text-[#14100C]"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>
              {mode === "camera"
                ? locale === "id"
                  ? "Capture & Unduh Crop"
                  : "Capture Crop"
                : locale === "id"
                  ? "Unduh Hasil Crop"
                  : "Download Crop"}
            </span>
          </button>
        )}
      </div>

      <ModelConfirmModal
        open={confirmOpen}
        modelName="Lightweight CACNet (MobileNetV2)"
        fileName="cacnet-mobilenetv2.onnx"
        sizeLabel="20.6 MB"
        onCancel={() => setConfirmOpen(false)}
        onConfirm={confirmDownloadAndRun}
      />
    </div>
  );
}
