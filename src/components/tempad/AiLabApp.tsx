"use client";

import { Cpu, ShieldCheck } from "lucide-react";
import { usePortfolioPreferences } from "@/context/PortfolioPreferencesContext";
import { useTemPad, type AiLabDemoId } from "@/context/TemPadContext";
import { playTempadSfx } from "@/lib/audio/tempadSynthSfx";
import { cn } from "@/lib/utils";

const LAB_DEMOS: {
  id: AiLabDemoId;
  code: string;
  name: string;
  runtime: string;
  size: string;
  descEn: string;
  descId: string;
}[] = [
  {
    id: "cacnet",
    code: "LAB-01",
    name: "Lightweight CACNet Auto-Crop",
    runtime: "onnxruntime-web (WASM / WebGL)",
    size: "20.6 MB ONNX",
    descEn:
      "Runs MobileNetV2 CACNet directly in your browser to predict optimal photographic crop boxes, Key Composition Map (KCM) heatmaps, and composition classes.",
    descId:
      "Menjalankan model MobileNetV2 CACNet langsung di browser untuk memprediksi kotak crop terbaik, heatmap Key Composition Map (KCM), dan kelas komposisi foto.",
  },
  {
    id: "sibi",
    code: "LAB-02",
    name: "SIBI Sign Language Detector",
    runtime: "@mediapipe/tasks-vision",
    size: "8.1 MB .task",
    descEn:
      "Real-time Indonesian Sign Language (SIBI) A-Z hand gesture detection from your webcam with adjustable confidence threshold, cooldown, and sentence builder.",
    descId:
      "Deteksi bahasa isyarat SIBI huruf A-Z secara real-time langsung dari webcam dengan pengatur threshold, cooldown, dan pembentuk kalimat.",
  },
  {
    id: "rag",
    code: "LAB-03",
    name: "Local RAG Pipeline Simulator",
    runtime: "Client-Side Pipeline Visualizer",
    size: "0 MB (Instant)",
    descEn:
      "Interactive walkthrough of paragraph-aware chunking, 768-dim embedding similarity retrieval in Qdrant, and grounded answer generation.",
    descId:
      "Simulasi interaktif alur chunking paragraf, pencarian kemiripan vektor Qdrant 768-dimensi, dan penyusunan jawaban berbasis sumber dokumen.",
  },
];

export function AiLabApp() {
  const { locale, sfxEnabled } = usePortfolioPreferences();
  const { activeDemo, setActiveDemo } = useTemPad();
  const current = LAB_DEMOS.find((d) => d.id === activeDemo) ?? LAB_DEMOS[0];

  return (
    <div data-testid="tempad-app-ai-lab" className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {LAB_DEMOS.map((demo) => {
          const active = demo.id === current.id;
          return (
            <button
              key={demo.id}
              type="button"
              data-testid={`ailab-tab-${demo.id}`}
              onClick={() => {
                playTempadSfx("click", sfxEnabled);
                setActiveDemo(demo.id);
              }}
              className={cn(
                "min-h-9 rounded-sm border px-3 font-mono text-xs font-bold tracking-wider transition-colors",
                active
                  ? "border-[#EE7D26] bg-[#EE7D26] text-[#14100C]"
                  : "border-[#3A2D22] bg-[#14100C] text-[#B3A38E] hover:border-[#EE7D26]/60 hover:text-[#F3EAD9]",
              )}
            >
              {demo.code} · {demo.id.toUpperCase()}
            </button>
          );
        })}
      </div>

      <div className="rounded-sm border border-[#3A2D22] bg-[#14100C] p-5">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#3A2D22] pb-3">
          <div>
            <p className="font-mono text-[10px] tracking-widest text-[#EE7D26]">
              {current.code} · {current.runtime}
            </p>
            <h3 className="mt-1 font-display text-2xl tracking-wide text-[#F3EAD9]">
              {current.name}
            </h3>
          </div>
          <span className="rounded-xs border border-[#34D399]/50 bg-[#1C1611] px-2.5 py-1 font-mono text-[11px] font-bold text-[#34D399]">
            {current.size}
          </span>
        </div>

        <p className="mt-3 text-sm leading-relaxed text-[#B3A38E]">
          {locale === "id" ? current.descId : current.descEn}
        </p>

        <div className="mt-4 flex items-start gap-2.5 rounded-sm border border-[#3A2D22] bg-[#1C1611] p-3 font-mono text-xs text-[#F3EAD9]">
          <ShieldCheck
            className="mt-0.5 h-4 w-4 shrink-0 text-[#34D399]"
            aria-hidden="true"
          />
          <span>
            {locale === "id"
              ? "100% lokal di browser. Model hanya diunduh setelah kamu konfirmasi di Milestone M5, dan foto/kamera tidak pernah dikirim ke server."
              : "100% client-side in your browser. Weights download only after explicit confirmation (activating in Milestone M5), and camera/image data never leaves your device."}
          </span>
        </div>

        <div className="mt-4 flex items-center gap-2 font-mono text-xs text-[#EE7D26]">
          <Cpu className="h-4 w-4" aria-hidden="true" />
          <span>
            {locale === "id"
              ? "Engine inferensi live siap disambung pada Milestone M5."
              : "Live inference runtime connects in Milestone M5."}
          </span>
        </div>
      </div>
    </div>
  );
}
