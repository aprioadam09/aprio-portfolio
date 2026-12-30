"use client";

import { CacnetDemoPanel } from "@/components/tempad/CacnetDemoPanel";
import { PacmanLabPanel } from "@/components/tempad/PacmanLabPanel";
import { RagDemoPanel } from "@/components/tempad/RagDemoPanel";
import { SibiDemoPanel } from "@/components/tempad/SibiDemoPanel";
import { SocketLabPanel } from "@/components/tempad/SocketLabPanel";
import { usePortfolioPreferences } from "@/context/PortfolioPreferencesContext";
import { useTemPad, type AiLabDemoId } from "@/context/TemPadContext";
import { playTempadSfx } from "@/lib/audio/tempadSynthSfx";
import { cn } from "@/lib/utils";

const LAB_TABS: { id: AiLabDemoId; code: string; label: string }[] = [
  { id: "cacnet", code: "LAB-01", label: "CACNET ONNX" },
  { id: "sibi", code: "LAB-02", label: "SIBI MEDIAPIPE" },
  { id: "rag", code: "LAB-03", label: "LOCAL RAG" },
  { id: "pacman", code: "LAB-04", label: "PAC-MAN" },
  { id: "socket", code: "LAB-05", label: "SOCKET TCP" },
];

export function AiLabApp() {
  const { sfxEnabled } = usePortfolioPreferences();
  const { activeDemo, setActiveDemo } = useTemPad();

  return (
    <div
      data-testid="tempad-app-ai-lab"
      className="flex h-full min-h-0 flex-col gap-3"
    >
      <div className="tva-slim-scroll flex shrink-0 flex-nowrap gap-1.5 overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible sm:pb-0">
        {LAB_TABS.map((tab) => {
          const active = tab.id === activeDemo;
          return (
            <button
              key={tab.id}
              type="button"
              data-testid={`ailab-tab-${tab.id}`}
              onClick={() => {
                playTempadSfx("click", sfxEnabled);
                setActiveDemo(tab.id);
              }}
              className={cn(
                "min-h-9 shrink-0 whitespace-nowrap rounded-sm border px-2.5 font-mono text-[11px] font-bold tracking-wider transition-colors sm:px-3 sm:text-xs",
                active
                  ? "border-[#EE7D26] bg-[#EE7D26] text-[#14100C]"
                  : "border-[#3A2D22] bg-[#14100C] text-[#B3A38E] hover:border-[#EE7D26]/60 hover:text-[#F3EAD9]",
              )}
            >
              {`${tab.code} · ${tab.label}`}
            </button>
          );
        })}
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto">
        {activeDemo === "cacnet" && <CacnetDemoPanel />}
        {activeDemo === "sibi" && <SibiDemoPanel />}
        {activeDemo === "rag" && <RagDemoPanel />}
        {activeDemo === "pacman" && <PacmanLabPanel />}
        {activeDemo === "socket" && <SocketLabPanel />}
      </div>
    </div>
  );
}
