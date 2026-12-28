"use client";

import { useState } from "react";
import {
  Minus,
  Pause,
  Play,
  Plus,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
} from "lucide-react";
import { useSoundtrack } from "@/context/SoundtrackContext";
import { cn } from "@/lib/utils";

export function SoundtrackDock() {
  const {
    isPlaying,
    currentTrack,
    volume,
    isMuted,
    togglePlay,
    nextTrack,
    prevTrack,
    volumeUp,
    volumeDown,
    toggleMute,
  } = useSoundtrack();

  const [pinnedOpen, setPinnedOpen] = useState(false);
  const [hovered, setHovered] = useState(false);
  const expanded = pinnedOpen || hovered;

  return (
    <aside
      aria-label="Background soundtrack controls"
      data-testid="soundtrack-dock"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="fixed bottom-4 left-4 z-40 flex flex-col items-start gap-2 font-mono text-[10px] text-[#F3EAD9]"
    >
      {expanded && (
        <div
          data-testid="soundtrack-popover"
          className="flex w-44 flex-col gap-2 rounded-sm border border-[#EE7D26]/60 bg-[#14100C]/95 p-2.5 shadow-[0_14px_34px_rgba(0,0,0,0.8)] backdrop-blur-xs"
        >
          <div className="flex items-center justify-between gap-1.5 border-b border-[#3A2D22] pb-1.5">
            <span
              className={cn(
                "h-1.5 w-1.5 shrink-0 rounded-full",
                isPlaying ? "bg-[#34D399]" : "bg-[#EE7D26]",
              )}
            />
            <span
              data-testid="soundtrack-track-title"
              className="flex-1 truncate font-bold tracking-wider text-[#F3EAD9]"
            >
              {currentTrack.title}
            </span>
          </div>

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

          <div className="flex items-center justify-between gap-1 border-t border-[#3A2D22] pt-1.5">
            <button
              type="button"
              onClick={toggleMute}
              data-testid="soundtrack-mute"
              aria-label={isMuted ? "Unmute soundtrack" : "Mute soundtrack"}
              className="inline-flex h-6 w-6 items-center justify-center rounded-xs text-[#B3A38E] hover:text-[#EE7D26]"
            >
              {isMuted || volume === 0 ? (
                <VolumeX className="h-3.5 w-3.5 text-[#E0492B]" aria-hidden="true" />
              ) : (
                <Volume2 className="h-3.5 w-3.5 text-[#F3A01E]" aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              onClick={volumeDown}
              data-testid="soundtrack-vol-down"
              aria-label="Volume down"
              className="inline-flex h-6 w-6 items-center justify-center rounded-xs border border-[#3A2D22] bg-[#1C1611] text-[#F3EAD9] hover:border-[#EE7D26]"
            >
              <Minus className="h-3 w-3" aria-hidden="true" />
            </button>

            <span
              data-testid="soundtrack-vol-value"
              className="w-8 text-center tabular-nums text-[#B3A38E]"
            >
              {isMuted ? "0%" : `${volume}%`}
            </span>

            <button
              type="button"
              onClick={volumeUp}
              data-testid="soundtrack-vol-up"
              aria-label="Volume up"
              className="inline-flex h-6 w-6 items-center justify-center rounded-xs border border-[#3A2D22] bg-[#1C1611] text-[#F3EAD9] hover:border-[#EE7D26]"
            >
              <Plus className="h-3 w-3" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}

      {/* Compact Spinning Vinyl Disc Trigger */}
      <button
        type="button"
        onClick={() => setPinnedOpen((prev) => !prev)}
        data-testid="soundtrack-vinyl-btn"
        aria-label={`Soundtrack player: ${currentTrack.title}`}
        aria-expanded={expanded}
        className="group relative flex h-12 w-12 items-center justify-center rounded-full border border-[#3A2D22] bg-[#14100C]/95 shadow-[0_10px_24px_rgba(0,0,0,0.75)] transition-colors hover:border-[#EE7D26]"
      >
        <svg
          viewBox="0 0 48 48"
          className={cn(
            "h-10 w-10",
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
            isPlaying ? "bg-[#34D399]" : "bg-[#B3A38E]",
          )}
        />
      </button>
    </aside>
  );
}
