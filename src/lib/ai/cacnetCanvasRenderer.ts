import type { CacnetResult } from "@/lib/ai/cacnetOnnxEngine";

export function drawCacnetOverlay(
  canvas: HTMLCanvasElement,
  source: HTMLImageElement | HTMLVideoElement,
  res: CacnetResult | null,
  heatmapOn: boolean,
  mirror = false,
) {
  const w =
    source instanceof HTMLVideoElement
      ? source.videoWidth || 640
      : source.naturalWidth || 640;
  const h =
    source instanceof HTMLVideoElement
      ? source.videoHeight || 420
      : source.naturalHeight || 420;

  if (canvas.width !== w || canvas.height !== h) {
    canvas.width = w;
    canvas.height = h;
  }

  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  ctx.clearRect(0, 0, w, h);
  ctx.save();
  if (mirror) {
    ctx.translate(w, 0);
    ctx.scale(-1, 1);
  }
  ctx.drawImage(source, 0, 0, w, h);
  ctx.restore();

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
        imgData.data[i * 4 + 3] = Math.round(v * 140);
      }
      hCtx.putImageData(imgData, 0, 0);
      ctx.save();
      if (mirror) {
        ctx.translate(w, 0);
        ctx.scale(-1, 1);
      }
      ctx.imageSmoothingEnabled = true;
      ctx.drawImage(heatCanvas, 0, 0, w, h);
      ctx.restore();
    }
  }

  const [rawX1, ny1, rawX2, ny2] = res.boxNorm;
  const nx1 = mirror ? 1 - rawX2 : rawX1;
  const nx2 = mirror ? 1 - rawX1 : rawX2;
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
}
