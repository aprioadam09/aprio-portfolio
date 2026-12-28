"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";

export interface SoundtrackItem {
  id: string;
  title: string;
  shortTitle: string;
}

export const SOUNDTRACK_LIST: SoundtrackItem[] = [
  { id: "0KOZ3VbPB0k", title: "TVA Theme — Loki OST", shortTitle: "TVA Theme" },
  {
    id: "183tEhupiSQ",
    title: "Loki Green Theme — Suite",
    shortTitle: "Loki Green",
  },
];

interface YTPlayerInstance {
  playVideo: () => void;
  pauseVideo: () => void;
  loadVideoById: (videoId: string) => void;
  setVolume: (vol: number) => void;
  mute: () => void;
  unMute: () => void;
  destroy: () => void;
}

interface YTNamespace {
  Player: new (
    el: HTMLElement | string,
    opts: {
      videoId: string;
      height: string;
      width: string;
      playerVars?: Record<string, number | string>;
      events?: {
        onReady?: (e: { target: YTPlayerInstance }) => void;
        onStateChange?: (e: { data: number }) => void;
      };
    },
  ) => YTPlayerInstance;
}

declare global {
  interface Window {
    YT?: YTNamespace;
    onYouTubeIframeAPIReady?: () => void;
  }
}

interface SoundtrackContextValue {
  isPlaying: boolean;
  trackIndex: number;
  currentTrack: SoundtrackItem;
  volume: number;
  isMuted: boolean;
  togglePlay: () => void;
  nextTrack: () => void;
  prevTrack: () => void;
  selectTrack: (index: number) => void;
  volumeUp: () => void;
  volumeDown: () => void;
  toggleMute: () => void;
}

const SoundtrackContext = createContext<SoundtrackContextValue | null>(null);

export function SoundtrackProvider({ children }: { children: ReactNode }) {
  const [trackIndex, setTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(35);
  const [isMuted, setIsMuted] = useState(false);

  const playerRef = useRef<YTPlayerInstance | null>(null);
  const hostRef = useRef<HTMLDivElement | null>(null);
  const readyRef = useRef(false);
  const userPausedRef = useRef(false);
  const volumeRef = useRef(volume);
  const isMutedRef = useRef(isMuted);

  useEffect(() => {
    volumeRef.current = volume;
    if (readyRef.current && playerRef.current) {
      playerRef.current.setVolume(volume);
    }
  }, [volume]);

  useEffect(() => {
    isMutedRef.current = isMuted;
    if (readyRef.current && playerRef.current) {
      if (isMuted) playerRef.current.mute();
      else playerRef.current.unMute();
    }
  }, [isMuted]);

  const ensurePlayer = useCallback(
    (autoPlayOnReady: boolean) => {
      if (playerRef.current || !hostRef.current) return;

      const init = () => {
        if (playerRef.current || !hostRef.current || !window.YT?.Player) return;
        playerRef.current = new window.YT.Player(hostRef.current, {
          height: "1",
          width: "1",
          videoId: SOUNDTRACK_LIST[0].id,
          playerVars: {
            autoplay: autoPlayOnReady ? 1 : 0,
            controls: 0,
            disablekb: 1,
            loop: 1,
            playsinline: 1,
            rel: 0,
          },
          events: {
            onReady: (event) => {
              readyRef.current = true;
              event.target.setVolume(volumeRef.current);
              if (isMutedRef.current) event.target.mute();
              if (autoPlayOnReady && !userPausedRef.current) {
                event.target.playVideo();
                setIsPlaying(true);
              }
            },
            onStateChange: (event) => {
              // 0 = ended -> loop to next track, 1 = playing, 2 = paused
              if (event.data === 0) {
                setTrackIndex((prev) => {
                  const next = (prev + 1) % SOUNDTRACK_LIST.length;
                  playerRef.current?.loadVideoById(SOUNDTRACK_LIST[next].id);
                  return next;
                });
              } else if (event.data === 1) {
                setIsPlaying(true);
              } else if (event.data === 2) {
                setIsPlaying(false);
              }
            },
          },
        });
      };

      if (window.YT?.Player) {
        init();
        return;
      }

      const prevCb = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => {
        prevCb?.();
        init();
      };

      if (!document.getElementById("yt-iframe-api-script")) {
        const script = document.createElement("script");
        script.id = "yt-iframe-api-script";
        script.src = "https://www.youtube.com/iframe_api";
        script.async = true;
        document.body.appendChild(script);
      }
    },
    [],
  );

  // Start background music cleanly on first user gesture (browser autoplay compliant)
  useEffect(() => {
    const startOnFirstGesture = () => {
      if (userPausedRef.current) return;
      ensurePlayer(true);
      if (readyRef.current && playerRef.current) {
        playerRef.current.playVideo();
        setIsPlaying(true);
      }
      window.removeEventListener("pointerdown", startOnFirstGesture);
      window.removeEventListener("keydown", startOnFirstGesture);
    };

    window.addEventListener("pointerdown", startOnFirstGesture, { once: true });
    window.addEventListener("keydown", startOnFirstGesture, { once: true });
    return () => {
      window.removeEventListener("pointerdown", startOnFirstGesture);
      window.removeEventListener("keydown", startOnFirstGesture);
    };
  }, [ensurePlayer]);

  const togglePlay = useCallback(() => {
    if (!playerRef.current) {
      userPausedRef.current = false;
      ensurePlayer(true);
      setIsPlaying(true);
      return;
    }
    if (isPlaying) {
      userPausedRef.current = true;
      playerRef.current.pauseVideo();
      setIsPlaying(false);
    } else {
      userPausedRef.current = false;
      playerRef.current.playVideo();
      setIsPlaying(true);
    }
  }, [ensurePlayer, isPlaying]);

  const selectTrack = useCallback(
    (index: number) => {
      const normalized =
        ((index % SOUNDTRACK_LIST.length) + SOUNDTRACK_LIST.length) %
        SOUNDTRACK_LIST.length;
      setTrackIndex(normalized);
      userPausedRef.current = false;
      if (!playerRef.current) {
        ensurePlayer(true);
        setIsPlaying(true);
        return;
      }
      if (readyRef.current) {
        playerRef.current.loadVideoById(SOUNDTRACK_LIST[normalized].id);
        playerRef.current.setVolume(volumeRef.current);
        setIsPlaying(true);
      }
    },
    [ensurePlayer],
  );

  const nextTrack = useCallback(() => {
    selectTrack(trackIndex + 1);
  }, [selectTrack, trackIndex]);

  const prevTrack = useCallback(() => {
    selectTrack(trackIndex - 1);
  }, [selectTrack, trackIndex]);

  const volumeUp = useCallback(() => {
    setIsMuted(false);
    setVolume((v) => Math.min(100, v + 10));
  }, []);

  const volumeDown = useCallback(() => {
    setVolume((v) => Math.max(0, v - 10));
  }, []);

  const toggleMute = useCallback(() => {
    setIsMuted((m) => !m);
  }, []);

  return (
    <SoundtrackContext.Provider
      value={{
        isPlaying,
        trackIndex,
        currentTrack: SOUNDTRACK_LIST[trackIndex],
        volume,
        isMuted,
        togglePlay,
        nextTrack,
        prevTrack,
        selectTrack,
        volumeUp,
        volumeDown,
        toggleMute,
      }}
    >
      {children}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed -bottom-10 -left-10 h-1 w-1 opacity-0"
      >
        <div ref={hostRef} />
      </div>
    </SoundtrackContext.Provider>
  );
}

export function useSoundtrack() {
  const ctx = useContext(SoundtrackContext);
  if (!ctx) {
    throw new Error("useSoundtrack must be used inside SoundtrackProvider");
  }
  return ctx;
}
