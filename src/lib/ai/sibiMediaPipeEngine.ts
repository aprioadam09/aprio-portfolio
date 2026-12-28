export interface SibiPrediction {
  gesture: string;
  confidence: number;
  latencyMs: number;
}

const MODEL_URL = "/models/sibi-gesture-recognizer.task";
const WASM_ROOT = "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@1.5.0/wasm";

type GestureRecognizerType =
  import("@mediapipe/tasks-vision").GestureRecognizer;

let recognizerPromise: Promise<GestureRecognizerType> | null = null;

export function isSibiLoaded(): boolean {
  return recognizerPromise !== null;
}

export async function loadSibiModel(): Promise<GestureRecognizerType> {
  if (recognizerPromise) return recognizerPromise;

  recognizerPromise = (async () => {
    const vision = await import("@mediapipe/tasks-vision");
    const fileset = await vision.FilesetResolver.forVisionTasks(WASM_ROOT);
    const recognizer = await vision.GestureRecognizer.createFromOptions(
      fileset,
      {
        baseOptions: {
          modelAssetPath: MODEL_URL,
          delegate: "GPU",
        },
        runningMode: "VIDEO",
        numHands: 1,
      },
    ).catch(async () => {
      // Clean CPU fallback if WebGL/GPU delegate is unavailable
      return vision.GestureRecognizer.createFromOptions(fileset, {
        baseOptions: {
          modelAssetPath: MODEL_URL,
          delegate: "CPU",
        },
        runningMode: "VIDEO",
        numHands: 1,
      });
    });

    return recognizer;
  })().catch((err) => {
    recognizerPromise = null;
    throw err;
  });

  return recognizerPromise;
}

export async function recognizeSibiVideoFrame(
  video: HTMLVideoElement,
  timestampMs: number,
): Promise<SibiPrediction> {
  const recognizer = await loadSibiModel();
  const t0 = performance.now();
  const res = recognizer.recognizeForVideo(video, timestampMs);
  const latencyMs = Number((performance.now() - t0).toFixed(1));

  const top = res.gestures?.[0]?.[0];
  if (!top || !top.categoryName || top.categoryName.toLowerCase() === "none") {
    return { gesture: "", confidence: 0, latencyMs };
  }

  return {
    gesture: top.categoryName,
    confidence: Number((top.score ?? 0).toFixed(4)),
    latencyMs,
  };
}
