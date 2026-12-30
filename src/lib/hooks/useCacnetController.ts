"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { drawCacnetOverlay } from "@/lib/ai/cacnetCanvasRenderer";
import {
  isCacnetLoaded,
  loadCacnetModel,
  runCacnetInference,
  type CacnetResult,
} from "@/lib/ai/cacnetOnnxEngine";

export const DEFAULT_CACNET_SAMPLE = "/samples/cacnet-sample-1.webp";
export type CacnetMode = "photo" | "camera";
export type CameraFacing = "user" | "environment";

export function useCacnetController() {
  const [mode, setMode] = useState<CacnetMode>("photo");
  const [facingMode, setFacingMode] = useState<CameraFacing>("user");
  const [canSwitchCamera, setCanSwitchCamera] = useState(false);
  const [imageUrl, setImageUrl] = useState(DEFAULT_CACNET_SAMPLE);
  const [showHeatmap, setShowHeatmap] = useState(true);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [pendingAction, setPendingAction] = useState<CacnetMode>("photo");
  const [loading, setLoading] = useState(false);
  const [cameraActive, setCameraActive] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<CacnetResult | null>(null);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const rafRef = useRef<number | null>(null);
  const busyRef = useRef(false);
  const lastInferRef = useRef(0);
  const latestResRef = useRef<CacnetResult | null>(null);
  const heatmapRef = useRef(showHeatmap);
  const mountedRef = useRef(true);
  const sessionTokenRef = useRef(0);
  const blobUrlRef = useRef<string | null>(null);
  const facingRef = useRef<CameraFacing>(facingMode);

  useEffect(() => {
    facingRef.current = facingMode;
  }, [facingMode]);

  const detectMultiCamera = useCallback(async () => {
    if (typeof window === "undefined" || !navigator.mediaDevices) return;
    const isCoarsePointer = window.matchMedia("(pointer: coarse)").matches;
    try {
      const devices = await navigator.mediaDevices.enumerateDevices();
      const videoCount = devices.filter((d) => d.kind === "videoinput").length;
      if (mountedRef.current) {
        setCanSwitchCamera(isCoarsePointer && videoCount >= 2);
      }
    } catch {
      // Fallback: only show on touch mobile/tablet devices supporting facingMode
      const supportsFacing = Boolean(
        navigator.mediaDevices.getSupportedConstraints?.().facingMode,
      );
      if (mountedRef.current) {
        setCanSwitchCamera(isCoarsePointer && supportsFacing);
      }
    }
  }, []);

  useEffect(() => {
    void detectMultiCamera();
  }, [detectMultiCamera]);

  useEffect(() => {
    heatmapRef.current = showHeatmap;
  }, [showHeatmap]);

  const stopCamera = useCallback(() => {
    sessionTokenRef.current += 1;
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
    if (mountedRef.current) {
      setCameraActive(false);
    }
  }, []);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
      stopCamera();
      if (blobUrlRef.current) {
        URL.revokeObjectURL(blobUrlRef.current);
        blobUrlRef.current = null;
      }
    };
  }, [stopCamera]);

  useEffect(() => {
    if (mode !== "photo") return;
    let active = true;
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      if (!active || !mountedRef.current) return;
      imgRef.current = img;
      if (canvasRef.current) {
        drawCacnetOverlay(canvasRef.current, img, result, showHeatmap, false);
      }
    };
    img.src = imageUrl;
    return () => {
      active = false;
    };
  }, [mode, imageUrl, result, showHeatmap]);

  const executePhotoInference = useCallback(async () => {
    if (!imgRef.current) return;
    const token = ++sessionTokenRef.current;
    setLoading(true);
    setError(null);
    try {
      const res = await runCacnetInference(imgRef.current);
      if (!mountedRef.current || token !== sessionTokenRef.current) return;
      setResult(res);
      latestResRef.current = res;
      if (canvasRef.current && imgRef.current) {
        drawCacnetOverlay(
          canvasRef.current,
          imgRef.current,
          res,
          heatmapRef.current,
          false,
        );
      }
    } catch (err) {
      if (!mountedRef.current || token !== sessionTokenRef.current) return;
      setError(
        err instanceof Error ? err.message : "Failed to run ONNX inference.",
      );
    } finally {
      if (mountedRef.current && token === sessionTokenRef.current) {
        setLoading(false);
      }
    }
  }, []);

  const startLiveCamera = useCallback(
    async (requestedFacing?: CameraFacing) => {
      const targetFacing = requestedFacing ?? facingRef.current;
      const token = ++sessionTokenRef.current;
      setLoading(true);
      setError(null);
      let acquiredStream: MediaStream | null = null;

      try {
        await loadCacnetModel();
        if (!mountedRef.current || token !== sessionTokenRef.current) return;

        acquiredStream = await navigator.mediaDevices.getUserMedia({
          video: {
            facingMode: { ideal: targetFacing },
            width: { ideal: 640 },
            height: { ideal: 480 },
          },
          audio: false,
        });

        // Critical race guard: if unmounted or stopped while getUserMedia was pending, immediately release camera hardware
        if (!mountedRef.current || token !== sessionTokenRef.current) {
          acquiredStream.getTracks().forEach((t) => t.stop());
          return;
        }

        streamRef.current = acquiredStream;
        if (videoRef.current) {
          videoRef.current.srcObject = acquiredStream;
          await videoRef.current.play();
        }
        if (!mountedRef.current || token !== sessionTokenRef.current) {
          acquiredStream.getTracks().forEach((t) => t.stop());
          streamRef.current = null;
          return;
        }

        setCameraActive(true);
        void detectMultiCamera();

        const loop = () => {
          if (!mountedRef.current || token !== sessionTokenRef.current) return;
          const video = videoRef.current;
          const canvas = canvasRef.current;
          if (!video || !canvas || !streamRef.current) return;

          if (!document.hidden && video.readyState >= 2) {
            drawCacnetOverlay(
              canvas,
              video,
              latestResRef.current,
              heatmapRef.current,
              facingRef.current === "user",
            );
            const now = performance.now();
            if (!busyRef.current && now - lastInferRef.current > 280) {
              busyRef.current = true;
              lastInferRef.current = now;
              void runCacnetInference(video)
                .then((res) => {
                  if (!mountedRef.current || token !== sessionTokenRef.current) {
                    return;
                  }
                  latestResRef.current = res;
                  setResult(res);
                })
                .catch(() => {})
                .finally(() => {
                  busyRef.current = false;
                });
            }
          }
          rafRef.current = requestAnimationFrame(loop);
        };

        rafRef.current = requestAnimationFrame(loop);
      } catch (err) {
        if (acquiredStream) {
          acquiredStream.getTracks().forEach((t) => t.stop());
        }
        stopCamera();
        if (!mountedRef.current) return;
        setError(
          err instanceof Error
            ? err.message
            : "Camera permission denied or ONNX model failed to load.",
        );
      } finally {
        if (mountedRef.current && token === sessionTokenRef.current) {
          setLoading(false);
        }
      }
    },
    [stopCamera, detectMultiCamera],
  );

  const handleSwitchCamera = useCallback(() => {
    const next: CameraFacing =
      facingRef.current === "user" ? "environment" : "user";
    facingRef.current = next;
    setFacingMode(next);
    if (cameraActive) {
      stopCamera();
      void startLiveCamera(next);
    }
  }, [cameraActive, stopCamera, startLiveCamera]);

  const handleRunPhoto = useCallback(() => {
    if (isCacnetLoaded()) void executePhotoInference();
    else {
      setPendingAction("photo");
      setConfirmOpen(true);
    }
  }, [executePhotoInference]);

  const handleToggleCamera = useCallback(() => {
    if (cameraActive) {
      stopCamera();
      return;
    }
    if (isCacnetLoaded()) void startLiveCamera();
    else {
      setPendingAction("camera");
      setConfirmOpen(true);
    }
  }, [cameraActive, startLiveCamera, stopCamera]);

  const handleUpload = useCallback(
    (event: React.ChangeEvent<HTMLInputElement>) => {
      const file = event.target.files?.[0];
      if (!file) return;
      stopCamera();
      if (blobUrlRef.current) {
        URL.revokeObjectURL(blobUrlRef.current);
      }
      const nextUrl = URL.createObjectURL(file);
      blobUrlRef.current = nextUrl;
      setMode("photo");
      setResult(null);
      latestResRef.current = null;
      setImageUrl(nextUrl);
    },
    [stopCamera],
  );

  const handleDownloadCrop = useCallback(() => {
    const src = mode === "camera" ? videoRef.current : imgRef.current;
    if (!src || !result) return;
    const natW =
      src instanceof HTMLVideoElement ? src.videoWidth : src.naturalWidth;
    const natH =
      src instanceof HTMLVideoElement ? src.videoHeight : src.naturalHeight;
    if (!natW || !natH) return;
    const [nx1, ny1, nx2, ny2] = result.boxNorm;
    const sx = Math.round(nx1 * natW);
    const sy = Math.round(ny1 * natH);
    const sw = Math.max(16, Math.round((nx2 - nx1) * natW));
    const sh = Math.max(16, Math.round((ny2 - ny1) * natH));
    const out = document.createElement("canvas");
    out.width = sw;
    out.height = sh;
    out.getContext("2d")?.drawImage(src, sx, sy, sw, sh, 0, 0, sw, sh);
    const a = document.createElement("a");
    a.href = out.toDataURL("image/png");
    a.download = "cacnet-optimal-crop.png";
    a.click();
  }, [mode, result]);

  const confirmDownloadAndRun = useCallback(() => {
    setConfirmOpen(false);
    if (pendingAction === "camera") void startLiveCamera();
    else void executePhotoInference();
  }, [executePhotoInference, pendingAction, startLiveCamera]);

  return {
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
  };
}
