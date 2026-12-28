"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Cpu, Download, Eye, EyeOff, Loader2, Upload } from "lucide-react";
import { ModelConfirmModal } from "@/components/tempad/ModelConfirmModal";
import { usePortfolioPreferences } from "@/context/PortfolioPreferencesContext";
import {
  isCacnetLoaded,
  runCacnetInference,
  type CacnetResult,
} from "@/lib/ai/cacnetOnnxEngine";

const DEFAULT_SAMPLE = "/samples/cacnet-sample-1.png";

export function CacnetDemoPanel() {
  const { locale } = usePortfolioPreferences();
  const [imageUrl, setImageUrl] = useState(DEFAULT_SAMPLE);
  const [showHeatmap, setShowHeatmap] = useState(true);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<CacnetResult | null>(null);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);

  const drawCanvas = useCallback(
    (img: HTMLImageElement, res: CacnetResult | null, heatmapOn: boolean) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const w = img.naturalWidth || 640;
      const h = img.naturalHeight || 420;
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      ctx.clearRect(0, 0, w, h);
      ctx.drawImage(img, 0, 0, w, h);

      if (!res) return;

      if (heatmapOn) {
        const heatCanvas = document.createElement("canvas");
        heatCanvas.width = res.kcmW;
        heatCanvas.height = res.kcmH;
        const hCtx = heatCanvas.getContext("2d");
        if (hCtx) {
          const imgData = hCtx.createImageData(res.kcmW, res.kcmH);
          for (let i = 0; i < res.kcmMap.length; i++) {
            const v = res.kcmMap[i];
            imgData.data[i * 4 + 0] = Math.round(238 * v + 17 * (1 - v));
            imgData.data[i * 4 + 1] = Math.round(160 * v + 21 * (1 - v));
            imgData.data[i * 4 + 2] = Math.round(38 * v + 32 * (1 - v));
            imgData.data[i * 4 + 3] = Math.round(v * 145);
          }
          hCtx.putImageData(imgData, 0, 0);
          ctx.save();
          ctx.imageSmoothingEnabled = true;
          ctx.drawImage(heatCanvas, 0, 0, w, h);
          ctx.restore();
        }
      }

      const [nx1, ny1, nx2, ny2] = res.boxNorm;
      const x1 = nx1 * w;
      const y1 = ny1 * h;
      const bw = Math.max(12, (nx2 - nx1) * w);
      const bh = Math.max(12, (ny2 - ny1) * h);

      ctx.strokeStyle = "#34D399";
      ctx.lineWidth = Math.max(2, Math.round(w / 220));
      ctx.strokeRect(x1, y1, bw, bh);

      const arm = Math.max(14, Math.round(Math.min(bw, bh) * 0.14));
      ctx.strokeStyle = "#EE7D26";
      ctx.lineWidth = Math.max(3, Math.round(w / 160));
      ctx.beginPath();
      ctx.moveTo(x1, y1 + arm);
      ctx.lineTo(x1, y1);
      ctx.lineTo(x1 + arm, y1);
      ctx.moveTo(x1 + bw - arm, y1);
      ctx.lineTo(x1 + bw, y1);
      ctx.lineTo(x1 + bw, y1 + arm);
      ctx.moveTo(x1, y1 + bh - arm);
      ctx.lineTo(x1, y1 + bh);
      ctx.lineTo(x1 + arm, y1 + bh);
      ctx.moveTo(x1 + bw - arm, y1 + bh);
      ctx.lineTo(x1 + bw, y1 + bh);
      ctx.lineTo(x1 + bw, y1 + bh - arm);
      ctx.stroke();
    },
    [],
  );

  useEffect(() => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      imgRef.current = img;
      drawCanvas(img, result, showHeatmap);
    };
    img.src = imageUrl;
  }, [imageUrl, result, showHeatmap, drawCanvas]);

  const executeInference = async () => {
    if (!imgRef.current) return;
    setLoading(true);
    setError(null);
    try {
      const res = await runCacnetInference(imgRef.current);
      setResult(res);
      drawCanvas(imgRef.current, res, showHeatmap);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to run ONNX inference.",
      );
    } finally {
      setLoading(false);
    }
  };

  const handleRunClick = () => {
    if (isCacnetLoaded()) {
      void executeInference();
    } else {
      setConfirmOpen(true);
    }
  };

  const handleUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    setResult(null);
    setImageUrl(url);
  };

  const handleDownloadCrop = () => {
    if (!imgRef.current || !result) return;
    const img = imgRef.current;
    const [nx1, ny1, nx2, ny2] = result.boxNorm;
    const sx = Math.round(nx1 * img.naturalWidth);
    const sy = Math.round(ny1 * img.naturalHeight);
    const sw = Math.max(16, Math.round((nx2 - nx1) * img.naturalWidth));
    const sh = Math.max(16, Math.round((ny2 - ny1) * img.naturalHeight));

    const out = document.createElement("canvas");
    out.width = sw;
    out.height = sh;
    out.getContext("2d")?.drawImage(img, sx, sy, sw, sh, 0, 0, sw, sh);
    const a = document.createElement("a");
    a.href = out.toDataURL("image/png");
    a.download = "cacnet-optimal-crop.png";
    a.click();
  };

  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1.15fr_0.85fr]">
      <div className="flex flex-col gap-2.5 rounded-sm border border-[#3A2D22] bg-[#14100C] p-3">
        <div className="relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden rounded-xs border border-[#3A2D22] bg-[#111520]">
          <canvas
            ref={canvasRef}
            data-testid="cacnet-canvas"
            className="max-h-full max-w-full object-contain"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            disabled={loading}
            onClick={handleRunClick}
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

          <button
            type="button"
            onClick={() => setShowHeatmap((v) => !v)}
            className="inline-flex min-h-9 items-center gap-1.5 rounded-xs border border-[#3A2D22] bg-[#1C1611] px-2.5 font-mono text-[11px] text-[#B3A38E] hover:border-[#EE7D26] hover:text-[#F3EAD9]"
          >
            {showHeatmap ? (
              <Eye className="h-3.5 w-3.5 text-[#34D399]" aria-hidden="true" />
            ) : (
              <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
            )}
            <span>KCM</span>
          </button>
        </div>
      </div>

      <div className="flex flex-col justify-between gap-3 rounded-sm border border-[#3A2D22] bg-[#14100C] p-4">
        <div>
          <p className="font-mono text-[10px] tracking-widest text-[#EE7D26]">
            LAB-01 // MOBILENETV2 ONNX (20.6 MB)
          </p>
          <h3 className="mt-1 font-display text-2xl text-[#F3EAD9]">
            Lightweight CACNet Auto-Crop
          </h3>
          <p className="mt-1.5 text-xs leading-relaxed text-[#B3A38E]">
            {locale === "id"
              ? "Memprediksi kotak crop komposisi terbaik dan heatmap KCM langsung di browser memakai onnxruntime-web."
              : "Predicts optimal composition crop boxes and KCM heatmaps directly in your browser using onnxruntime-web."}
          </p>

          {error && (
            <p className="mt-3 rounded-xs border border-[#E0492B]/60 bg-[#E0492B]/10 p-2 font-mono text-[11px] text-[#E0492B]">
              {error}
            </p>
          )}

          {result ? (
            <div className="mt-4 space-y-2.5">
              <div className="flex items-center justify-between rounded-xs border border-[#34D399]/40 bg-[#1C1611] px-3 py-2 font-mono text-xs">
                <span className="font-bold text-[#34D399]">
                  {result.topClass}
                </span>
                <span className="tabular-nums text-[#F3EAD9]">
                  {`${(result.confidence * 100).toFixed(1)}% · ${result.latencyMs}ms`}
                </span>
              </div>

              <div className="space-y-1.5">
                {result.topScores.map((s) => (
                  <div key={s.label} className="space-y-0.5 font-mono text-[10px]">
                    <div className="flex justify-between text-[#B3A38E]">
                      <span>{s.label}</span>
                      <span className="tabular-nums">
                        {`${(s.confidence * 100).toFixed(1)}%`}
                      </span>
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
                ? "Klik Jalankan CACNet ONNX untuk mengunduh model (20.6 MB) dan melihat hasil crop."
                : "Click Run CACNet ONNX to confirm model download (20.6 MB) and inspect live crop predictions."}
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
            <span>{locale === "id" ? "Unduh Hasil Crop" : "Download Crop"}</span>
          </button>
        )}
      </div>

      <ModelConfirmModal
        open={confirmOpen}
        modelName="Lightweight CACNet (MobileNetV2)"
        fileName="cacnet-mobilenetv2.onnx"
        sizeLabel="20.6 MB"
        onCancel={() => setConfirmOpen(false)}
        onConfirm={() => {
          setConfirmOpen(false);
          void executeInference();
        }}
      />
    </div>
  );
}
