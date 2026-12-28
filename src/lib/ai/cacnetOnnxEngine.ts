export const CACNET_CLASSES = [
  "Rule of Thirds",
  "Vertical",
  "Horizontal",
  "Diagonal",
  "Curved",
  "Triangle",
  "Center",
  "Symmetric",
  "Pattern",
] as const;

export interface CacnetScore {
  label: string;
  confidence: number;
}

export interface CacnetResult {
  topClass: string;
  confidence: number;
  topScores: CacnetScore[];
  /** Normalized [x1, y1, x2, y2] in 0..1 coordinates */
  boxNorm: [number, number, number, number];
  /** Normalized KCM heatmap 0..1 */
  kcmMap: Float32Array;
  kcmH: number;
  kcmW: number;
  latencyMs: number;
  backend: string;
}

const INPUT_SIZE = 224;
const MEAN = [0.485, 0.456, 0.406];
const STD = [0.229, 0.224, 0.225];
const MODEL_URL = "/models/cacnet-mobilenetv2.onnx";

type OrtModule = typeof import("onnxruntime-web");
type OrtSession = import("onnxruntime-web").InferenceSession;

let ortModule: OrtModule | null = null;
let sessionPromise: Promise<OrtSession> | null = null;
let activeBackend = "wasm";

export function isCacnetLoaded(): boolean {
  return sessionPromise !== null;
}

export async function loadCacnetModel(): Promise<OrtSession> {
  if (sessionPromise) return sessionPromise;

  sessionPromise = (async () => {
    const ort = await import("onnxruntime-web");
    ortModule = ort;
    ort.env.wasm.numThreads = 1;
    ort.env.wasm.wasmPaths =
      "https://cdn.jsdelivr.net/npm/onnxruntime-web@1.31.1/dist/";

    const session = await ort.InferenceSession.create(MODEL_URL, {
      executionProviders: ["wasm"],
      graphOptimizationLevel: "all",
    });
    activeBackend = "wasm";
    return session;
  })().catch((err) => {
    sessionPromise = null;
    throw err;
  });

  return sessionPromise;
}

function softmax(arr: ArrayLike<number>): Float32Array {
  let maxVal = -Infinity;
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] > maxVal) maxVal = arr[i];
  }
  const exps = new Float32Array(arr.length);
  let sum = 0;
  for (let i = 0; i < arr.length; i++) {
    const e = Math.exp(arr[i] - maxVal);
    exps[i] = e;
    sum += e;
  }
  for (let i = 0; i < arr.length; i++) exps[i] /= sum || 1;
  return exps;
}

/**
 * Exact TypeScript port of OnnxPostProcess (anchor_stride=8, image_size=224x224)
 * from demo_live_ghostnet_onnx.py:
 * 4 anchors per 14x14 cell -> 28x28 pixel-shuffled grid -> bilinear KCM sample -> softmax weighted box.
 */
function decodeCropBox(
  offsetsData: Float32Array,
  offsetsDims: readonly number[],
  kcmData: Float32Array,
  kcmH: number,
  kcmW: number,
): [number, number, number, number] {
  const featH = offsetsDims[2] ?? 14;
  const featW = offsetsDims[3] ?? 14;
  const upscale = 2;
  const outH = featH * upscale;
  const outW = featW * upscale;

  // 4 anchors for anchor_stride=8: (2,2), (2,6), (6,2), (6,6)
  const anchorPairs: [number, number][] = [
    [2, 2],
    [2, 6],
    [6, 2],
    [6, 6],
  ];

  const total = outH * outW;
  const regs = new Float32Array(total * 4);
  const kcmSamples = new Float32Array(total);

  for (let fy = 0; fy < featH; fy++) {
    for (let fx = 0; fx < featW; fx++) {
      for (let a = 0; a < 4; a++) {
        const subY = Math.floor(a / upscale);
        const subX = a % upscale;
        const gy = fy * upscale + subY;
        const gx = fx * upscale + subX;
        const idx = gy * outW + gx;

        // Anchor coordinates in 224x224 space (matching PyTorch meshgrid ij)
        const ancX = fy * 16 + anchorPairs[a][0];
        const ancY = fx * 16 + anchorPairs[a][1];

        // Channel index in offsets: (n * 4 + c), shape [1, 16, featH, featW]
        const baseSpatial = fy * featW + fx;
        const dx1 = offsetsData[(a * 4 + 0) * featH * featW + baseSpatial];
        const dy1 = offsetsData[(a * 4 + 1) * featH * featW + baseSpatial];
        const dx2 = offsetsData[(a * 4 + 2) * featH * featW + baseSpatial];
        const dy2 = offsetsData[(a * 4 + 3) * featH * featW + baseSpatial];

        regs[idx * 4 + 0] = dx1 + ancX;
        regs[idx * 4 + 1] = dy1 + ancY;
        regs[idx * 4 + 2] = dx2 + ancX;
        regs[idx * 4 + 3] = dy2 + ancY;

        // Bilinear sample from kcm [kcmH, kcmW] using align_corners=True
        const u = Math.min(kcmW - 1, Math.max(0, (ancX / INPUT_SIZE) * (kcmW - 1)));
        const v = Math.min(kcmH - 1, Math.max(0, (ancY / INPUT_SIZE) * (kcmH - 1)));
        const x0 = Math.floor(u);
        const y0 = Math.floor(v);
        const x1 = Math.min(kcmW - 1, x0 + 1);
        const y1 = Math.min(kcmH - 1, y0 + 1);
        const wx = u - x0;
        const wy = v - y0;

        const v00 = kcmData[y0 * kcmW + x0];
        const v10 = kcmData[y0 * kcmW + x1];
        const v01 = kcmData[y1 * kcmW + x0];
        const v11 = kcmData[y1 * kcmW + x1];
        kcmSamples[idx] =
          (v00 * (1 - wx) + v10 * wx) * (1 - wy) +
          (v01 * (1 - wx) + v11 * wx) * wy;
      }
    }
  }

  const weights = softmax(kcmSamples);
  let bx1 = 0;
  let by1 = 0;
  let bx2 = 0;
  let by2 = 0;
  for (let i = 0; i < total; i++) {
    const w = weights[i];
    bx1 += w * regs[i * 4 + 0];
    by1 += w * regs[i * 4 + 1];
    bx2 += w * regs[i * 4 + 2];
    by2 += w * regs[i * 4 + 3];
  }

  const nx1 = Math.min(1, Math.max(0, Math.min(bx1, bx2) / INPUT_SIZE));
  const ny1 = Math.min(1, Math.max(0, Math.min(by1, by2) / INPUT_SIZE));
  const nx2 = Math.min(1, Math.max(0, Math.max(bx1, bx2) / INPUT_SIZE));
  const ny2 = Math.min(1, Math.max(0, Math.max(by1, by2) / INPUT_SIZE));
  return [nx1, ny1, nx2, ny2];
}

export async function runCacnetInference(
  image: HTMLImageElement | HTMLCanvasElement | HTMLVideoElement,
): Promise<CacnetResult> {
  const session = await loadCacnetModel();
  if (!ortModule) throw new Error("ONNX Runtime module unavailable.");

  const canvas = document.createElement("canvas");
  canvas.width = INPUT_SIZE;
  canvas.height = INPUT_SIZE;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas 2D context unavailable.");
  ctx.drawImage(image, 0, 0, INPUT_SIZE, INPUT_SIZE);
  const { data } = ctx.getImageData(0, 0, INPUT_SIZE, INPUT_SIZE);

  const chw = new Float32Array(3 * INPUT_SIZE * INPUT_SIZE);
  const plane = INPUT_SIZE * INPUT_SIZE;
  for (let i = 0; i < plane; i++) {
    chw[i] = (data[i * 4] / 255 - MEAN[0]) / STD[0];
    chw[plane + i] = (data[i * 4 + 1] / 255 - MEAN[1]) / STD[1];
    chw[2 * plane + i] = (data[i * 4 + 2] / 255 - MEAN[2]) / STD[2];
  }

  const inputName = session.inputNames[0] ?? "input";
  const tensor = new ortModule.Tensor("float32", chw, [1, 3, INPUT_SIZE, INPUT_SIZE]);

  const t0 = performance.now();
  const outputs = await session.run({ [inputName]: tensor });
  const latencyMs = Number((performance.now() - t0).toFixed(1));

  const outNames = session.outputNames;
  const logitsTensor = outputs.logits ?? outputs[outNames[0]];
  const kcmTensor = outputs.kcm ?? outputs[outNames[1]];
  const offsetsTensor = outputs.offsets ?? outputs[outNames[2]];

  const logitsData = logitsTensor.data as Float32Array;
  const probs = softmax(logitsData);
  const scored: CacnetScore[] = CACNET_CLASSES.map((label, i) => ({
    label,
    confidence: Number((probs[i] ?? 0).toFixed(4)),
  })).sort((a, b) => b.confidence - a.confidence);

  const kcmRaw = kcmTensor.data as Float32Array;
  const kcmH = kcmTensor.dims[2] ?? 14;
  const kcmW = kcmTensor.dims[3] ?? 14;
  const kcmNorm = new Float32Array(kcmH * kcmW);
  let kcmMax = 0;
  for (let i = 0; i < kcmNorm.length; i++) {
    const v = Math.max(0, kcmRaw[i] ?? 0);
    kcmNorm[i] = v;
    if (v > kcmMax) kcmMax = v;
  }
  if (kcmMax > 0) {
    for (let i = 0; i < kcmNorm.length; i++) kcmNorm[i] /= kcmMax;
  }

  const boxNorm = decodeCropBox(
    offsetsTensor.data as Float32Array,
    offsetsTensor.dims,
    kcmRaw,
    kcmH,
    kcmW,
  );

  return {
    topClass: scored[0]?.label ?? "Rule of Thirds",
    confidence: scored[0]?.confidence ?? 0,
    topScores: scored.slice(0, 3),
    boxNorm,
    kcmMap: kcmNorm,
    kcmH,
    kcmW,
    latencyMs,
    backend: activeBackend,
  };
}
