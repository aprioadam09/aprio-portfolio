"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  Pause,
  Play,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
import { useSoundtrack } from "@/context/SoundtrackContext";
import { cn } from "@/lib/utils";

function formatTimestamp(sec: number): string {
  if (!Number.isFinite(sec) || sec <= 0) return "00:00";
  const total = Math.floor(sec);
  const mins = Math.floor(total / 60);
  const secs = total % 60;
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

export function SoundtrackDock() {
  const {
    isPlaying,
    isBuffering,
    currentTrack,
    volume,
    isMuted,
    currentTime,
    duration,
    togglePlay,
    nextTrack,
    prevTrack,
    setVolumeLevel,
    toggleMute,
    seekTo,
  } = useSoundtrack();

  const [pinnedOpen, setPinnedOpen] = useState(false);
  const [hovered, setHovered] = useState(false);
  const dockRef = useRef<HTMLElement | null>(null);
  const expanded = pinnedOpen || hovered;

  const closePopover = useCallback(() => {
    setPinnedOpen(false);
    setHovered(false);
  }, []);

  // Reliable close via outside click/tap or Escape key
  useEffect(() => {
    if (!expanded) return;

    const onPointerDown = (event: PointerEvent) => {
      if (dockRef.current && !dockRef.current.contains(event.target as Node)) {
        closePopover();
      }
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closePopover();
      }
    };

    document.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [expanded, closePopover]);

  const effectiveVolume = isMuted ? 0 : volume;

  const handleVinylToggle = () => {
    if (pinnedOpen) {
      closePopover();
    } else {
      setPinnedOpen(true);
    }
  };

  return (
    <aside
      ref={dockRef}
      aria-label="Background soundtrack controls"
      data-testid="soundtrack-dock"
      onPointerEnter={(e) => {
        if (e.pointerType !== "touch") setHovered(true);
      }}
      onPointerLeave={(e) => {
        if (e.pointerType !== "touch") setHovered(false);
      }}
      className="fixed bottom-3 left-3 z-40 flex flex-col items-start gap-2 font-mono text-[10px] text-[#F3EAD9] sm:bottom-4 sm:left-4"
    >
      {expanded && (
        <div
          data-testid="soundtrack-popover"
          className="flex w-56 flex-col gap-2 rounded-sm border border-[#EE7D26]/60 bg-[#14100C]/95 p-3 shadow-[0_14px_34px_rgba(0,0,0,0.8)] backdrop-blur-xs"
        >
          <div className="flex items-center justify-between gap-1.5 border-b border-[#3A2D22] pb-1.5">
            <span
              className={cn(
                "h-1.5 w-1.5 shrink-0 rounded-full",
                isBuffering
                  ? "animate-pulse bg-[#F3A01E]"
                  : isPlaying
                    ? "bg-[#34D399]"
                    : "bg-[#B3A38E]",
              )}
            />
            <span
              data-testid="soundtrack-track-title"
              className="flex-1 truncate font-bold tracking-wider text-[#F3EAD9]"
            >
              {currentTrack.title}
            </span>
            <span className="shrink-0 text-[9px] text-[#B3A38E]">
              {isBuffering ? "LOAD" : isPlaying ? "PLAY" : "IDLE"}
            </span>
            <button
              type="button"
              onClick={closePopover}
              data-testid="soundtrack-close-btn"
              aria-label="Close soundtrack controls"
              className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-xs text-[#B3A38E] hover:bg-[#1C1611] hover:text-[#EE7D26]"
            >
              <X className="h-3 w-3" aria-hidden="true" />
            </button>
          </div>

          {/* Live Timestamp + Seek Bar */}
          <div className="space-y-1">
            <div className="flex items-center justify-between tabular-nums text-[9px] text-[#B3A38E]">
              <span data-testid="soundtrack-timestamp">
                {`${formatTimestamp(currentTime)} / ${duration > 0 ? formatTimestamp(duration) : "--:--"}`}
              </span>
            </div>
            <input
              type="range"
              min={0}
              max={duration > 0 ? Math.floor(duration) : 100}
              step={1}
              value={Math.floor(currentTime)}
              disabled={duration <= 0}
              onChange={(e) => seekTo(Number(e.target.value))}
              aria-label="Track progress"
              className="h-1 w-full cursor-pointer accent-[#EE7D26] disabled:cursor-default disabled:opacity-50"
            />
          </div>

          {/* Transport Buttons */}
          <div className="flex items-center justify-between gap-1">
            <button
              type="button"
              onClick={prevTrack}
              data-testid="soundtrack-prev"
              aria-label="Previous soundtrack"
              className="inline-flex h-7 flex-1 items-center justify-center rounded-xs border border-[#3A2D22] bg-[#1C1611] text-[#B3A38E] transition-colors hover:border-[#EE7D26] hover:text-[#F3EAD9]"
            >
              <SkipBack className="h-3.5 w-3.5" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={togglePlay}
              data-testid="soundtrack-play-toggle"
              aria-label={isPlaying ? "Pause soundtrack" : "Play soundtrack"}
              aria-pressed={isPlaying}
              className="inline-flex h-7 flex-1 items-center justify-center rounded-xs bg-[#EE7D26] text-[#14100C] transition-colors hover:bg-[#F3A01E]"
            >
              {isPlaying ? (
                <Pause className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <Play className="h-3.5 w-3.5" aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              onClick={nextTrack}
              data-testid="soundtrack-next"
              aria-label="Next soundtrack"
              className="inline-flex h-7 flex-1 items-center justify-center rounded-xs border border-[#3A2D22] bg-[#1C1611] text-[#B3A38E] transition-colors hover:border-[#EE7D26] hover:text-[#F3EAD9]"
            >
              <SkipForward className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>

          {/* Volume Slider (Steps of 5) */}
          <div className="flex items-center gap-2 border-t border-[#3A2D22] pt-1.5">
            <button
              type="button"
              onClick={toggleMute}
              data-testid="soundtrack-mute"
              aria-label={isMuted ? "Unmute soundtrack" : "Mute soundtrack"}
              className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-xs text-[#B3A38E] hover:text-[#EE7D26]"
            >
              {effectiveVolume === 0 ? (
                <VolumeX className="h-3.5 w-3.5 text-[#E0492B]" aria-hidden="true" />
              ) : (
                <Volume2 className="h-3.5 w-3.5 text-[#F3A01E]" aria-hidden="true" />
              )}
            </button>

            <input
              type="range"
              min={0}
              max={100}
              step={5}
              value={effectiveVolume}
              onChange={(e) => setVolumeLevel(Number(e.target.value))}
              data-testid="soundtrack-vol-slider"
              aria-label="Soundtrack volume"
              className="h-1.5 min-w-0 flex-1 cursor-pointer accent-[#EE7D26]"
            />

            <span
              data-testid="soundtrack-vol-value"
              className="w-9 shrink-0 text-right tabular-nums text-[#B3A38E]"
            >
              {`${effectiveVolume}%`}
            </span>
          </div>
        </div>
      )}

      {/* Compact Spinning Vinyl Disc Trigger */}
      <button
        type="button"
        onClick={handleVinylToggle}
        data-testid="soundtrack-vinyl-btn"
        aria-label={`Soundtrack player: ${currentTrack.title}`}
        aria-expanded={expanded}
        className="group relative flex h-10 w-10 items-center justify-center rounded-full border border-[#3A2D22] bg-[#14100C]/95 shadow-[0_10px_24px_rgba(0,0,0,0.75)] transition-colors hover:border-[#EE7D26] sm:h-12 sm:w-12"
      >
        <svg
          viewBox="0 0 48 48"
          className={cn(
            "h-8 w-8 sm:h-10 sm:w-10",
            isPlaying ? "tva-vinyl-spin" : "tva-vinyl-paused",
          )}
          aria-hidden="true"
        >
          <circle cx="24" cy="24" r="22" fill="#111520" stroke="#3A2D22" strokeWidth="1.5" />
          <circle cx="24" cy="24" r="17.5" fill="none" stroke="#261E17" strokeWidth="1.2" />
          <circle cx="24" cy="24" r="13.5" fill="none" stroke="#261E17" strokeWidth="1.2" />
          <path d="M 10 17 A 16 16 0 0 1 17 10" fill="none" stroke="#F3EAD9" strokeOpacity="0.22" strokeWidth="1.4" strokeLinecap="round" />
          <path d="M 38 31 A 16 16 0 0 1 31 38" fill="none" stroke="#F3EAD9" strokeOpacity="0.22" strokeWidth="1.4" strokeLinecap="round" />
          <circle cx="24" cy="24" r="7.5" fill="#EE7D26" />
          <circle cx="24" cy="24" r="2.2" fill="#14100C" />
        </svg>
        <span
          className={cn(
            "absolute right-0.5 bottom-0.5 h-2.5 w-2.5 rounded-full border border-[#14100C]",
            isBuffering
              ? "animate-pulse bg-[#F3A01E]"
              : isPlaying
                ? "bg-[#34D399]"
                : "bg-[#B3A38E]",
          )}
        />
      </button>
    </aside>
  );
}
