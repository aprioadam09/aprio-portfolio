"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp, RotateCcw, X } from "lucide-react";
import { usePortfolioPreferences } from "@/context/PortfolioPreferencesContext";
import { playTempadSfx } from "@/lib/audio/tempadSynthSfx";
import { useBodyScrollLock } from "@/lib/hooks/useBodyScrollLock";

// Exact 25x23 maze from Aprio's Processing Game.pde (1=wall, 0=coin, 2=player spawn)
const BASE_MAP: number[][] = [
  [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
  [1,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,1],
  [1,0,1,1,1,1,1,0,1,1,1,0,1,0,1,1,1,1,1,0,1,1,1,0,1],
  [1,0,1,1,1,1,1,0,1,1,1,0,1,0,1,1,1,1,1,0,1,1,1,0,1],
  [1,0,0,0,0,0,0,0,0,0,0,0,2,0,0,0,0,0,0,0,0,0,0,0,1],
  [1,1,1,1,1,0,1,1,1,0,1,1,1,1,1,0,1,1,1,0,1,1,1,0,1],
  [1,0,0,0,1,0,1,1,1,0,0,0,1,0,0,0,0,0,1,0,0,0,1,0,1],
  [1,0,1,0,0,0,0,0,0,0,1,0,1,0,1,1,1,0,0,0,1,0,0,0,1],
  [1,0,1,1,1,0,1,1,1,1,1,0,1,0,1,1,1,0,1,1,1,1,1,0,1],
  [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
  [1,1,1,1,0,1,0,1,1,1,0,1,1,1,0,1,1,1,0,1,0,1,1,1,1],
  [1,1,1,1,0,1,0,1,0,1,0,1,0,0,0,1,0,0,0,1,0,1,1,1,1],
  [1,0,0,0,0,1,0,1,0,0,0,1,1,1,0,1,1,1,0,1,0,0,0,0,1],
  [1,1,1,1,0,1,0,1,0,1,0,0,0,1,0,1,0,0,0,1,0,1,1,1,1],
  [1,1,1,1,0,1,0,1,1,1,0,1,1,1,0,1,1,1,0,1,0,1,1,1,1],
  [1,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
  [1,0,1,1,1,1,1,0,1,0,0,0,0,0,1,0,1,1,1,1,1,1,1,0,1],
  [1,0,1,0,0,0,0,0,1,1,1,1,1,1,1,0,0,0,1,0,0,0,1,0,1],
  [1,0,1,0,1,0,1,0,1,0,0,0,1,0,0,0,1,0,1,0,1,0,1,0,1],
  [1,0,0,0,1,0,1,0,0,0,1,0,1,0,1,0,1,0,0,0,1,0,1,0,1],
  [1,0,1,1,1,0,1,1,1,1,1,0,1,0,1,1,1,1,1,0,1,1,1,0,1],
  [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
  [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
];

const ROWS = BASE_MAP.length;
const COLS = BASE_MAP[0].length;
const CELL = 20;
const DIRS = [
  { dx: 1, dy: 0 },
  { dx: -1, dy: 0 },
  { dx: 0, dy: 1 },
  { dx: 0, dy: -1 },
];

interface GhostState {
  x: number;
  y: number;
  dx: number;
  dy: number;
  color: string;
}

interface PacmanGameModalProps {
  open: boolean;
  onClose: () => void;
}

function countCoins(grid: number[][]): number {
  let n = 0;
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      if (grid[r][c] === 0) n += 1;
    }
  }
  return n;
}

const TOTAL_COINS = countCoins(BASE_MAP);

export function PacmanGameModal({ open, onClose }: PacmanGameModalProps) {
  const { locale, sfxEnabled } = usePortfolioPreferences();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [score, setScore] = useState(0);
  const [status, setStatus] = useState<"playing" | "win" | "gameover">("playing");
  const [resetKey, setResetKey] = useState(0);

  const dirRef = useRef({ dx: 1, dy: 0 });
  const nextDirRef = useRef({ dx: 1, dy: 0 });

  useBodyScrollLock(open);

  const handleRestart = useCallback(() => {
    dirRef.current = { dx: 1, dy: 0 };
    nextDirRef.current = { dx: 1, dy: 0 };
    setScore(0);
    setStatus("playing");
    setResetKey((k) => k + 1);
  }, []);

  const setDirection = useCallback((dx: number, dy: number) => {
    nextDirRef.current = { dx, dy };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }
      if (e.key === "ArrowUp" || e.key === "w" || e.key === "W") {
        e.preventDefault();
        setDirection(0, -1);
      } else if (e.key === "ArrowDown" || e.key === "s" || e.key === "S") {
        e.preventDefault();
        setDirection(0, 1);
      } else if (e.key === "ArrowLeft" || e.key === "a" || e.key === "A") {
        e.preventDefault();
        setDirection(-1, 0);
      } else if (e.key === "ArrowRight" || e.key === "d" || e.key === "D") {
        e.preventDefault();
        setDirection(1, 0);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose, setDirection]);

  useEffect(() => {
    if (!open) return;
    const coins = BASE_MAP.map((row) => row.map((v) => v === 0));
    const player = { x: 12, y: 4 };
    const ghosts: GhostState[] = [
      { x: 10, y: 15, dx: 1, dy: 0, color: "#E0492B" },
      { x: 15, y: 15, dx: -1, dy: 0, color: "#34D399" },
    ];
    let localScore = 0;
    let mouthTick = 0;
    let ended = false;

    const canWalk = (x: number, y: number) =>
      y >= 0 && y < ROWS && x >= 0 && x < COLS && BASE_MAP[y][x] !== 1;

    const draw = () => {
      const ctx = canvasRef.current?.getContext("2d");
      if (!ctx) return;
      ctx.fillStyle = "#111520";
      ctx.fillRect(0, 0, COLS * CELL, ROWS * CELL);

      for (let r = 0; r < ROWS; r++) {
        for (let c = 0; c < COLS; c++) {
          if (BASE_MAP[r][c] === 1) {
            ctx.fillStyle = "#1E293B";
            ctx.fillRect(c * CELL + 1, r * CELL + 1, CELL - 2, CELL - 2);
            ctx.strokeStyle = "#EE7D26";
            ctx.lineWidth = 0.7;
            ctx.strokeRect(c * CELL + 1.5, r * CELL + 1.5, CELL - 3, CELL - 3);
          } else if (coins[r][c]) {
            ctx.fillStyle = "#F3A01E";
            ctx.beginPath();
            ctx.arc(c * CELL + CELL / 2, r * CELL + CELL / 2, 2.6, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }

      // Draw Pac-Man
      const px = player.x * CELL + CELL / 2;
      const py = player.y * CELL + CELL / 2;
      const angle = Math.atan2(dirRef.current.dy, dirRef.current.dx);
      const mouth = mouthTick % 2 === 0 ? 0.25 * Math.PI : 0.06 * Math.PI;
      ctx.fillStyle = "#FBBF24";
      ctx.beginPath();
      ctx.moveTo(px, py);
      ctx.arc(px, py, CELL * 0.42, angle + mouth, angle + Math.PI * 2 - mouth);
      ctx.closePath();
      ctx.fill();

      // Draw Ghosts
      for (const g of ghosts) {
        const gx = g.x * CELL + CELL / 2;
        const gy = g.y * CELL + CELL / 2;
        ctx.fillStyle = g.color;
        ctx.beginPath();
        ctx.arc(gx, gy - 1, CELL * 0.38, Math.PI, 0);
        ctx.lineTo(gx + CELL * 0.38, gy + CELL * 0.38);
        ctx.lineTo(gx - CELL * 0.38, gy + CELL * 0.38);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = "#F3EAD9";
        ctx.fillRect(gx - 4, gy - 3, 2.5, 2.5);
        ctx.fillRect(gx + 1.5, gy - 3, 2.5, 2.5);
      }
    };

    draw();
    const timer = window.setInterval(() => {
      if (document.hidden || ended) return;
      mouthTick += 1;

      const nd = nextDirRef.current;
      if (canWalk(player.x + nd.dx, player.y + nd.dy)) {
        dirRef.current = nd;
      }
      const cd = dirRef.current;
      if (canWalk(player.x + cd.dx, player.y + cd.dy)) {
        player.x += cd.dx;
        player.y += cd.dy;
      }

      if (coins[player.y][player.x]) {
        coins[player.y][player.x] = false;
        localScore += 1;
        setScore(localScore);
        if (localScore % 6 === 0) playTempadSfx("beep", sfxEnabled);
        if (localScore >= TOTAL_COINS) {
          ended = true;
          setStatus("win");
          playTempadSfx("confirm", sfxEnabled);
        }
      }

      // Move ghosts (slightly slower on odd ticks for fair playability)
      if (mouthTick % 2 === 0 && !ended) {
        for (const g of ghosts) {
          const valid = DIRS.filter((d) => canWalk(g.x + d.dx, g.y + d.dy));
          const forward = valid.filter((d) => !(d.dx === -g.dx && d.dy === -g.dy));
          const pool = forward.length > 0 ? forward : valid;
          const pick = pool[Math.floor(Math.random() * pool.length)];
          if (pick) {
            g.dx = pick.dx;
            g.dy = pick.dy;
            g.x += pick.dx;
            g.y += pick.dy;
          }
        }
      }

      if (!ended && ghosts.some((g) => g.x === player.x && g.y === player.y)) {
        ended = true;
        setStatus("gameover");
        playTempadSfx("prune", sfxEnabled);
      }

      draw();
    }, 155);

    return () => window.clearInterval(timer);
  }, [open, resetKey, sfxEnabled]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Pac-Man 2D OOP Live Demo"
      data-testid="pacman-demo-modal"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#14100C]/90 p-4 backdrop-blur-xs"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="flex max-h-[92dvh] w-full max-w-xl flex-col overflow-y-auto rounded-lg border-2 border-[#EE7D26] bg-[#1C1611] p-4 shadow-2xl"
      >
        <div className="flex items-center justify-between gap-2 border-b border-[#3A2D22] pb-3">
          <div>
            <p className="font-mono text-[10px] tracking-[0.18em] text-[#EE7D26]">
              FILE-15 // PROCESSING OOP PORT (25x23 MAZE)
            </p>
            <h3 className="font-display text-2xl tracking-wide text-[#F3EAD9]">
              PAC-MAN 2D LIVE DEMO
            </h3>
          </div>
          <div className="flex items-center gap-2">
            <span
              data-testid="pacman-score"
              className="rounded-xs border border-[#3A2D22] bg-[#14100C] px-2.5 py-1 font-mono text-xs font-bold tabular-nums text-[#F3A01E]"
            >
              {`${score} / ${TOTAL_COINS}`}
            </span>
            <button
              type="button"
              onClick={handleRestart}
              aria-label="Restart Pac-Man"
              className="inline-flex h-8 w-8 items-center justify-center rounded-xs border border-[#3A2D22] bg-[#14100C] text-[#F3EAD9] hover:border-[#EE7D26]"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={onClose}
              data-testid="pacman-close-btn"
              aria-label="Close Pac-Man demo"
              className="inline-flex h-8 w-8 items-center justify-center rounded-xs border border-[#3A2D22] bg-[#14100C] text-[#F3EAD9] hover:border-[#EE7D26]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="relative mt-3 flex justify-center overflow-hidden rounded-sm border border-[#3A2D22] bg-[#111520] p-2">
          <canvas
            ref={canvasRef}
            width={COLS * CELL}
            height={ROWS * CELL}
            data-testid="pacman-canvas"
            className="h-auto w-full max-w-[500px]"
          />
          {status !== "playing" && (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-[#14100C]/85 font-mono">
              <p className="font-display text-4xl tracking-wider text-[#EE7D26]">
                {status === "win" ? "YOU WIN!" : "GAME OVER"}
              </p>
              <p className="text-xs text-[#F3EAD9]">{`SCORE: ${score} / ${TOTAL_COINS}`}</p>
              <button
                type="button"
                onClick={handleRestart}
                className="rounded-sm bg-[#EE7D26] px-4 py-2 text-xs font-bold text-[#14100C] hover:bg-[#F3A01E]"
              >
                {locale === "id" ? "Main Lagi" : "Play Again"}
              </button>
            </div>
          )}
        </div>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] text-[#B3A38E]">
          <span>
            {locale === "id"
              ? "Kontrol: Tombol Panah / WASD atau D-Pad"
              : "Controls: Arrow Keys / WASD or D-Pad"}
          </span>
          <div className="flex items-center gap-1">
            <button type="button" onClick={() => setDirection(-1, 0)} aria-label="Move left" className="inline-flex h-8 w-8 items-center justify-center rounded-xs border border-[#3A2D22] bg-[#14100C] text-[#F3EAD9] hover:border-[#EE7D26]">
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
            <button type="button" onClick={() => setDirection(0, -1)} aria-label="Move up" className="inline-flex h-8 w-8 items-center justify-center rounded-xs border border-[#3A2D22] bg-[#14100C] text-[#F3EAD9] hover:border-[#EE7D26]">
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
            <button type="button" onClick={() => setDirection(0, 1)} aria-label="Move down" className="inline-flex h-8 w-8 items-center justify-center rounded-xs border border-[#3A2D22] bg-[#14100C] text-[#F3EAD9] hover:border-[#EE7D26]">
              <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
            <button type="button" onClick={() => setDirection(1, 0)} aria-label="Move right" className="inline-flex h-8 w-8 items-center justify-center rounded-xs border border-[#3A2D22] bg-[#14100C] text-[#F3EAD9] hover:border-[#EE7D26]">
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
