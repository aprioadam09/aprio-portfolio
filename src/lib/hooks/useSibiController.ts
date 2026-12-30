"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  isSibiLoaded,
  loadSibiModel,
  recognizeSibiVideoFrame,
} from "@/lib/ai/sibiMediaPipeEngine";

const SIBI_FRAME_INTERVAL_MS = 80;
export type SibiCameraFacing = "user" | "environment";

export function useSibiController() {
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [cameraActive, setCameraActive] = useState(false);
  const [facingMode, setFacingMode] = useState<SibiCameraFacing>("user");
  const [canSwitchCamera, setCanSwitchCamera] = useState(false);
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
  const lastInferTimeRef = useRef(0);
  const thresholdRef = useRef(threshold);
  const mountedRef = useRef(true);
  const sessionTokenRef = useRef(0);
  const facingRef = useRef<SibiCameraFacing>(facingMode);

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
    thresholdRef.current = threshold;
  }, [threshold]);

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
    };
  }, [stopCamera]);

  const startLoop = useCallback((token: number) => {
    const tick = async () => {
      if (!mountedRef.current || token !== sessionTokenRef.current) return;
      const video = videoRef.current;
      if (!video || !streamRef.current) return;

      const now = performance.now();
      if (
        !document.hidden &&
        video.readyState >= 2 &&
        now - lastInferTimeRef.current >= SIBI_FRAME_INTERVAL_MS
      ) {
        lastInferTimeRef.current = now;
        try {
          const res = await recognizeSibiVideoFrame(video, now);
          if (!mountedRef.current || token !== sessionTokenRef.current) return;

          if (res.gesture && res.confidence >= thresholdRef.current) {
            setPrediction(res);
            if (res.gesture === lastGestureRef.current) {
              streakRef.current += 1;
            } else {
              lastGestureRef.current = res.gesture;
              streakRef.current = 1;
            }
            const tNow = performance.now();
            if (streakRef.current >= 4 && tNow - lastAppendTimeRef.current > 1100) {
              setSentence((prev) => (prev + res.gesture).slice(-32));
              lastAppendTimeRef.current = tNow;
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

      if (mountedRef.current && token === sessionTokenRef.current) {
        rafRef.current = requestAnimationFrame(tick);
      }
    };

    rafRef.current = requestAnimationFrame(tick);
  }, []);

  const startSibiSession = useCallback(
    async (requestedFacing?: SibiCameraFacing) => {
      const targetFacing = requestedFacing ?? facingRef.current;
      const token = ++sessionTokenRef.current;
      setLoading(true);
      setError(null);
      let acquiredStream: MediaStream | null = null;

      try {
        await loadSibiModel();
        if (!mountedRef.current || token !== sessionTokenRef.current) return;

        acquiredStream = await navigator.mediaDevices.getUserMedia({
          video: {
            facingMode: { ideal: targetFacing },
            width: { ideal: 640 },
            height: { ideal: 480 },
          },
          audio: false,
        });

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
        startLoop(token);
      } catch (err) {
        if (acquiredStream) {
          acquiredStream.getTracks().forEach((t) => t.stop());
        }
        stopCamera();
        if (!mountedRef.current) return;
        setError(
          err instanceof Error
            ? err.message
            : "Camera permission denied or MediaPipe failed to initialize.",
        );
      } finally {
        if (mountedRef.current && token === sessionTokenRef.current) {
          setLoading(false);
        }
      }
    },
    [startLoop, stopCamera, detectMultiCamera],
  );

  const handleSwitchCamera = useCallback(() => {
    const next: SibiCameraFacing =
      facingRef.current === "user" ? "environment" : "user";
    facingRef.current = next;
    setFacingMode(next);
    if (cameraActive) {
      stopCamera();
      void startSibiSession(next);
    }
  }, [cameraActive, stopCamera, startSibiSession]);

  const handleToggleCamera = useCallback(() => {
    if (cameraActive) {
      stopCamera();
      return;
    }
    if (isSibiLoaded()) {
      void startSibiSession();
    } else {
      setConfirmOpen(true);
    }
  }, [cameraActive, startSibiSession, stopCamera]);

  return {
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
  };
}
