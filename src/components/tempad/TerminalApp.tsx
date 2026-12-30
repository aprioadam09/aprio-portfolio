"use client";

import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";
import { usePortfolioPreferences } from "@/context/PortfolioPreferencesContext";
import { useTemPad } from "@/context/TemPadContext";
import { profileData } from "@/data/profile";
import { playTempadSfx } from "@/lib/audio/tempadSynthSfx";
import { executeTempadCommand } from "@/lib/cli/tempadCliParser";

interface TerminalEntry {
  id: number;
  command?: string;
  lines: string[];
}

const INITIAL_HISTORY: TerminalEntry[] = [
  {
    id: 0,
    lines: [
      "AAT CHRONICLE TERMINAL // TEMPAD CLI v2.6",
      'Type "help" for commands, or try "whoami", "ls projects", "616", "prune".',
    ],
  },
];

const QUICK_CMDS = [
  "help",
  "whoami",
  "ls projects",
  "socket Indonesia",
  "616",
  "prune",
];

export function TerminalApp() {
  const { sfxEnabled } = usePortfolioPreferences();
  const {
    setActiveApp,
    setActiveDemo,
    pendingTerminalCommand,
    consumeTerminalCommand,
  } = useTemPad();
  const [history, setHistory] = useState<TerminalEntry[]>(INITIAL_HISTORY);
  const [input, setInput] = useState("");
  const outputRef = useRef<HTMLDivElement | null>(null);

  const runCommand = useCallback(
    (raw: string) => {
      const trimmed = raw.trim();
      if (!trimmed) return;
      const result = executeTempadCommand(trimmed);

      if (result.sfx) {
        playTempadSfx(result.sfx, sfxEnabled);
      }

      if (result.clear) {
        setHistory(INITIAL_HISTORY);
        setInput("");
        return;
      }

      setHistory((prev) => [
        ...prev,
        { id: Date.now() + prev.length, command: trimmed, lines: result.lines },
      ]);
      setInput("");

      if (result.downloadCv) {
        const link = document.createElement("a");
        link.href = profileData.cvPath;
        link.download = profileData.cvFilename;
        link.click();
      }

      if (result.switchDemo) {
        setActiveDemo(result.switchDemo);
      }
      if (result.switchApp) {
        setActiveApp(result.switchApp);
      }
    },
    [sfxEnabled, setActiveApp, setActiveDemo],
  );

  useEffect(() => {
    if (!pendingTerminalCommand) return;
    runCommand(pendingTerminalCommand);
    consumeTerminalCommand();
  }, [pendingTerminalCommand, consumeTerminalCommand, runCommand]);

  useEffect(() => {
    const id = requestAnimationFrame(() => {
      if (outputRef.current) {
        outputRef.current.scrollTop = outputRef.current.scrollHeight;
      }
    });
    return () => cancelAnimationFrame(id);
  }, [history]);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    runCommand(input);
  };

  return (
    <div
      data-testid="tempad-app-terminal"
      className="flex h-full min-h-0 flex-col gap-3 font-mono text-xs"
    >
      <div className="flex shrink-0 flex-wrap gap-1.5">
        {QUICK_CMDS.map((cmd) => (
          <button
            key={cmd}
            type="button"
            onClick={() => runCommand(cmd)}
            className="rounded-xs border border-[#3A2D22] bg-[#14100C] px-2.5 py-1 text-[11px] text-[#B3A38E] transition-colors hover:border-[#EE7D26] hover:text-[#F3EAD9]"
          >
            $ {cmd}
          </button>
        ))}
      </div>

      <div
        ref={outputRef}
        data-testid="tempad-cli-output"
        className="min-h-0 flex-1 overflow-y-auto rounded-sm border border-[#3A2D22] bg-[#110D0A] p-3.5 text-[#F3EAD9]"
      >
        {history.map((entry) => (
          <div key={entry.id} className="mb-3 last:mb-0">
            {entry.command && (
              <p className="break-words text-[#EE7D26]">
                <span className="text-[#34D399]">aat@tempad</span>:~$ {entry.command}
              </p>
            )}
            {entry.lines.map((line, idx) => (
              <p
                key={idx}
                className="break-words whitespace-pre-wrap leading-relaxed text-[#F3EAD9]/90"
              >
                {line}
              </p>
            ))}
          </div>
        ))}
      </div>

      <form onSubmit={handleSubmit} className="flex shrink-0 items-center gap-2">
        <label htmlFor="tempad-cli-input" className="sr-only">
          TemPad CLI Command
        </label>
        <div className="flex flex-1 items-center gap-2 rounded-sm border border-[#3A2D22] bg-[#14100C] px-3 py-2 focus-within:border-[#EE7D26]">
          <span className="text-[#34D399]">$</span>
          <input
            id="tempad-cli-input"
            data-testid="tempad-cli-input"
            type="text"
            value={input}
            onChange={(event) => setInput(event.target.value)}
            placeholder="help, whoami, ls projects, 616..."
            autoComplete="off"
            className="w-full bg-transparent text-xs text-[#F3EAD9] placeholder-[#B3A38E]/60 focus:outline-none"
          />
        </div>
        <button
          type="submit"
          className="min-h-9 rounded-sm bg-[#EE7D26] px-4 font-bold tracking-wider text-[#14100C] hover:bg-[#F3A01E]"
        >
          RUN
        </button>
      </form>
    </div>
  );
}
