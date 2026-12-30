"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp, RotateCcw } from "lucide-react";
import { usePortfolioPreferences } from "@/context/PortfolioPreferencesContext";
import { playTempadSfx } from "@/lib/audio/tempadSynthSfx";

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
const CELL = 18;
const DIRS = [
  { dx: 1, dy: 0 },
  { dx: -1, dy: 0 },
  { dx: 0, dy: 1 },
  { dx: 0, dy: -1 },
];
const TOTAL_COINS = BASE_MAP.flat().filter((v) => v === 0).length;

export function PacmanLabPanel() {
  const { locale, sfxEnabled } = usePortfolioPreferences();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [score, setScore] = useState(0);
  const [status, setStatus] = useState<"playing" | "win" | "gameover">("playing");
  const [resetKey, setResetKey] = useState(0);

  const dirRef = useRef({ dx: 1, dy: 0 });
  const nextDirRef = useRef({ dx: 1, dy: 0 });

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
    const onKeyDown = (e: KeyboardEvent) => {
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
  }, [setDirection]);

  useEffect(() => {
    const coins = BASE_MAP.map((row) => row.map((v) => v === 0));
    const player = { x: 12, y: 4 };
    const ghosts = [
      { x: 10, y: 15, dx: 1, dy: 0, color: "#E0492B" },
      { x: 15, y: 15, dx: -1, dy: 0, color: "#34D399" },
    ];
    let localScore = 0;
    let tick = 0;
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
            ctx.arc(c * CELL + CELL / 2, r * CELL + CELL / 2, 2.3, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }

      const px = player.x * CELL + CELL / 2;
      const py = player.y * CELL + CELL / 2;
      const angle = Math.atan2(dirRef.current.dy, dirRef.current.dx);
      const mouth = tick % 2 === 0 ? 0.25 * Math.PI : 0.06 * Math.PI;
      ctx.fillStyle = "#FBBF24";
      ctx.beginPath();
      ctx.moveTo(px, py);
      ctx.arc(px, py, CELL * 0.42, angle + mouth, angle + Math.PI * 2 - mouth);
      ctx.closePath();
      ctx.fill();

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
        ctx.fillRect(gx - 3.5, gy - 2.5, 2.2, 2.2);
        ctx.fillRect(gx + 1.3, gy - 2.5, 2.2, 2.2);
      }
    };

    draw();
    const timer = window.setInterval(() => {
      if (document.hidden || ended) return;
      tick += 1;
      const nd = nextDirRef.current;
      if (canWalk(player.x + nd.dx, player.y + nd.dy)) dirRef.current = nd;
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

      if (tick % 2 === 0 && !ended) {
        for (const g of ghosts) {
          const valid = DIRS.filter((d) => canWalk(g.x + d.dx, g.y + d.dy));
          const fwd = valid.filter((d) => !(d.dx === -g.dx && d.dy === -g.dy));
          const pool = fwd.length > 0 ? fwd : valid;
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
  }, [resetKey, sfxEnabled]);

  return (
    <div
      data-testid="pacman-lab-panel"
      className="grid grid-cols-1 gap-4 lg:grid-cols-[1.2fr_0.8fr]"
    >
      <div className="relative flex items-center justify-center overflow-hidden rounded-sm border border-[#3A2D22] bg-[#111520] p-2">
        <canvas
          ref={canvasRef}
          width={COLS * CELL}
          height={ROWS * CELL}
          data-testid="pacman-lab-canvas"
          className="h-auto max-h-[380px] w-full max-w-[450px] object-contain"
        />
        {status !== "playing" && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-[#14100C]/85 font-mono">
            <p className="font-display text-3xl tracking-wider text-[#EE7D26]">
              {status === "win" ? "YOU WIN!" : "GAME OVER"}
            </p>
            <button
              type="button"
              onClick={handleRestart}
              className="rounded-sm bg-[#EE7D26] px-4 py-1.5 text-xs font-bold text-[#14100C] hover:bg-[#F3A01E]"
            >
              {locale === "id" ? "Main Lagi" : "Play Again"}
            </button>
          </div>
        )}
      </div>

      <div className="flex flex-col justify-between gap-3 rounded-sm border border-[#3A2D22] bg-[#14100C] p-4">
        <div>
          <p className="font-mono text-[10px] tracking-widest text-[#EE7D26]">
            LAB-04 // PROCESSING OOP PORT (25x23)
          </p>
          <h3 className="mt-1 font-display text-2xl text-[#F3EAD9]">
            Pac-Man 2D OOP Game
          </h3>
          <p className="mt-1.5 text-xs leading-relaxed text-[#B3A38E]">
            {locale === "id"
              ? "Port langsung labirin 25x23 (272 koin) dan 2 ghost dari tugas OOP Java/Processing ke HTML5 Canvas."
              : "Direct HTML5 Canvas port of the 25x23 maze (272 coins) and 2 ghosts from the Java/Processing OOP final project."}
          </p>

          <div className="mt-4 flex items-center justify-between rounded-xs border border-[#3A2D22] bg-[#1C1611] px-3 py-2 font-mono text-xs">
            <span className="text-[#B3A38E]">SCORE</span>
            <span className="font-bold tabular-nums text-[#F3A01E]">
              {`${score} / ${TOTAL_COINS}`}
            </span>
          </div>
        </div>

        <div className="space-y-2.5">
          <div className="grid grid-cols-3 gap-1.5 sm:max-w-[160px]">
            <div />
            <button type="button" onClick={() => setDirection(0, -1)} aria-label="Move up" className="inline-flex h-10 items-center justify-center rounded-xs border border-[#3A2D22] bg-[#1C1611] text-[#F3EAD9] hover:border-[#EE7D26]">
              <ArrowUp className="h-4 w-4" aria-hidden="true" />
            </button>
            <div />
            <button type="button" onClick={() => setDirection(-1, 0)} aria-label="Move left" className="inline-flex h-10 items-center justify-center rounded-xs border border-[#3A2D22] bg-[#1C1611] text-[#F3EAD9] hover:border-[#EE7D26]">
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <button type="button" onClick={() => setDirection(0, 1)} aria-label="Move down" className="inline-flex h-10 items-center justify-center rounded-xs border border-[#3A2D22] bg-[#1C1611] text-[#F3EAD9] hover:border-[#EE7D26]">
              <ArrowDown className="h-4 w-4" aria-hidden="true" />
            </button>
            <button type="button" onClick={() => setDirection(1, 0)} aria-label="Move right" className="inline-flex h-10 items-center justify-center rounded-xs border border-[#3A2D22] bg-[#1C1611] text-[#F3EAD9] hover:border-[#EE7D26]">
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <button
            type="button"
            onClick={handleRestart}
            className="inline-flex min-h-9 w-full items-center justify-center gap-1.5 rounded-xs border border-[#EE7D26] bg-[#1C1611] px-3 font-mono text-xs font-bold text-[#EE7D26] hover:bg-[#EE7D26] hover:text-[#14100C]"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{locale === "id" ? "Mulai Ulang" : "Restart Game"}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
