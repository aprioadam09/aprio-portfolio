"use client";

import {
  Minus,
  Music,
  Pause,
  Play,
  Plus,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
} from "lucide-react";
import { useSoundtrack } from "@/context/SoundtrackContext";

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

  return (
    <aside
      aria-label="Background soundtrack controls"
      data-testid="soundtrack-dock"
      className="fixed bottom-4 left-4 z-40 flex items-center gap-1.5 rounded-sm border border-[#3A2D22] bg-[#14100C]/95 px-2.5 py-1.5 font-mono text-[10px] text-[#F3EAD9] shadow-[0_12px_32px_rgba(0,0,0,0.65)] backdrop-blur-xs"
    >
      <div className="hidden items-center gap-1.5 border-r border-[#3A2D22] pr-2 sm:flex">
        <Music
          className={
            isPlaying
              ? "h-3.5 w-3.5 text-[#34D399]"
              : "h-3.5 w-3.5 text-[#EE7D26]"
          }
          aria-hidden="true"
        />
        <span
          data-testid="soundtrack-track-title"
          className="max-w-[96px] truncate font-bold tracking-wider text-[#F3EAD9]"
        >
          {currentTrack.shortTitle}
        </span>
      </div>

      <button
        type="button"
        onClick={prevTrack}
        data-testid="soundtrack-prev"
        aria-label="Previous soundtrack"
        className="inline-flex h-7 w-7 items-center justify-center rounded-xs border border-transparent text-[#B3A38E] transition-colors hover:border-[#3A2D22] hover:text-[#F3EAD9]"
      >
        <SkipBack className="h-3.5 w-3.5" aria-hidden="true" />
      </button>

      <button
        type="button"
        onClick={togglePlay}
        data-testid="soundtrack-play-toggle"
        aria-label={isPlaying ? "Pause soundtrack" : "Play soundtrack"}
        aria-pressed={isPlaying}
        className="inline-flex h-7 w-7 items-center justify-center rounded-xs bg-[#EE7D26] text-[#14100C] transition-colors hover:bg-[#F3A01E]"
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
        className="inline-flex h-7 w-7 items-center justify-center rounded-xs border border-transparent text-[#B3A38E] transition-colors hover:border-[#3A2D22] hover:text-[#F3EAD9]"
      >
        <SkipForward className="h-3.5 w-3.5" aria-hidden="true" />
      </button>

      <div className="flex items-center gap-1 border-l border-[#3A2D22] pl-1.5">
        <button
          type="button"
          onClick={toggleMute}
          data-testid="soundtrack-mute"
          aria-label={isMuted ? "Unmute soundtrack" : "Mute soundtrack"}
          className="inline-flex h-7 w-7 items-center justify-center rounded-xs text-[#B3A38E] hover:text-[#EE7D26]"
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
          className="w-7 text-center tabular-nums text-[#B3A38E]"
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
    </aside>
  );
}
