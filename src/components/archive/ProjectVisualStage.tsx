"use client";

import { Cpu, Database, Lock, Radio, ScanEye } from "lucide-react";
import type { ProjectArchiveItem } from "@/types/portfolio";

interface ProjectVisualStageProps {
  project: ProjectArchiveItem;
  indexLabel: string;
  hasLiveDemo: boolean;
}

function SchematicArtwork({ category }: { category: ProjectArchiveItem["category"] }) {
  switch (category) {
    case "ai-cv":
      return (
        <svg viewBox="0 0 360 190" className="h-full w-full" aria-hidden="true">
          <defs>
            <pattern id="cv-grid" width="24" height="24" patternUnits="userSpaceOnUse">
              <path d="M 24 0 L 0 0 0 24" fill="none" stroke="#3A2D22" strokeWidth="0.7" />
            </pattern>
          </defs>
          <rect width="360" height="190" fill="url(#cv-grid)" />
          <line x1="120" y1="0" x2="120" y2="190" stroke="#EE7D26" strokeOpacity="0.22" strokeDasharray="4 4" />
          <line x1="240" y1="0" x2="240" y2="190" stroke="#EE7D26" strokeOpacity="0.22" strokeDasharray="4 4" />
          <line x1="0" y1="63" x2="360" y2="63" stroke="#EE7D26" strokeOpacity="0.22" strokeDasharray="4 4" />
          <line x1="0" y1="127" x2="360" y2="127" stroke="#EE7D26" strokeOpacity="0.22" strokeDasharray="4 4" />
          <rect x="86" y="34" width="188" height="122" fill="#EE7D26" fillOpacity="0.06" stroke="#EE7D26" strokeWidth="1.6" />
          <path d="M86 52V34h18M256 34h18v18M274 138v18h-18M104 156H86v-18" fill="none" stroke="#34D399" strokeWidth="2.4" />
          <circle cx="180" cy="95" r="24" fill="none" stroke="#F3A01E" strokeWidth="1.2" strokeDasharray="3 3" />
          <circle cx="180" cy="95" r="3.5" fill="#34D399" />
          <text x="94" y="48" fill="#34D399" fontSize="9" fontFamily="monospace">ROI_LOCK // 0.94 IoU</text>
          <text x="205" y="148" fill="#F3A01E" fontSize="9" fontFamily="monospace">ONNX_INT8</text>
        </svg>
      );
    case "enterprise-web":
      return (
        <svg viewBox="0 0 360 190" className="h-full w-full" aria-hidden="true">
          <rect x="24" y="28" width="94" height="44" rx="2" fill="#1C1611" stroke="#EE7D26" strokeWidth="1.3" />
          <rect x="134" y="74" width="94" height="44" rx="2" fill="#1C1611" stroke="#F3A01E" strokeWidth="1.3" />
          <rect x="244" y="28" width="92" height="44" rx="2" fill="#1C1611" stroke="#34D399" strokeWidth="1.3" />
          <rect x="244" y="118" width="92" height="44" rx="2" fill="#1C1611" stroke="#E0492B" strokeWidth="1.3" />
          <path d="M118 50h34v24M228 96h16V50M228 96h16v44" fill="none" stroke="#B3A38E" strokeWidth="1.3" strokeDasharray="3 3" />
          <text x="34" y="54" fill="#F3EAD9" fontSize="9" fontFamily="monospace">INGEST_NODE</text>
          <text x="144" y="100" fill="#F3A01E" fontSize="9" fontFamily="monospace">CORE_ENGINE</text>
          <text x="254" y="54" fill="#34D399" fontSize="9" fontFamily="monospace">LIVE_SYNC</text>
          <text x="254" y="144" fill="#E0492B" fontSize="9" fontFamily="monospace">AUDIT_LOG</text>
        </svg>
      );
    case "iot-hardware":
      return (
        <svg viewBox="0 0 360 190" className="h-full w-full" aria-hidden="true">
          <circle cx="72" cy="95" r="28" fill="#1C1611" stroke="#EE7D26" strokeWidth="1.5" />
          <circle cx="180" cy="95" r="34" fill="#1C1611" stroke="#34D399" strokeWidth="1.6" />
          <circle cx="288" cy="95" r="28" fill="#1C1611" stroke="#F3A01E" strokeWidth="1.5" />
          <line x1="100" y1="95" x2="146" y2="95" stroke="#EE7D26" strokeWidth="1.6" />
          <line x1="214" y1="95" x2="260" y2="95" stroke="#34D399" strokeWidth="1.6" />
          <text x="51" y="98" fill="#F3EAD9" fontSize="9" fontFamily="monospace">SENSOR</text>
          <text x="160" y="98" fill="#34D399" fontSize="9" fontFamily="monospace">STM32</text>
          <text x="272" y="98" fill="#F3A01E" fontSize="9" fontFamily="monospace">MQTT</text>
          <text x="108" y="156" fill="#B3A38E" fontSize="9" fontFamily="monospace">HARDWARE_BUS // TELEMETRY</text>
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 360 190" className="h-full w-full" aria-hidden="true">
          <path d="M18 110 Q 60 40, 102 110 T 186 110 T 270 110 T 342 110" fill="none" stroke="#EE7D26" strokeWidth="2" />
          <path d="M18 110 Q 60 155, 102 110 T 186 110 T 270 110 T 342 110" fill="none" stroke="#34D399" strokeOpacity="0.6" strokeWidth="1.4" strokeDasharray="4 4" />
          <line x1="18" y1="110" x2="342" y2="110" stroke="#3A2D22" strokeWidth="1" />
          <circle cx="102" cy="110" r="4" fill="#F3A01E" />
          <circle cx="186" cy="110" r="4" fill="#34D399" />
          <circle cx="270" cy="110" r="4" fill="#EE7D26" />
          <text x="24" y="34" fill="#B3A38E" fontSize="9" fontFamily="monospace">TELEMETRY_BUS // REALTIME_SIGNAL</text>
        </svg>
      );
  }
}

export function ProjectVisualStage({
  project,
  indexLabel,
  hasLiveDemo,
}: ProjectVisualStageProps) {
  const CategoryIcon =
    project.category === "ai-cv"
      ? ScanEye
      : project.category === "enterprise-web"
        ? Database
        : project.category === "iot-hardware"
          ? Cpu
          : Radio;

  return (
    <div className="relative flex flex-col justify-between overflow-hidden rounded-sm border border-[#3A2D22] bg-[#14100C] p-4">
      <div className="flex items-center justify-between gap-2 border-b border-[#3A2D22] pb-2.5 font-mono text-[10px]">
        <span className="inline-flex items-center gap-1.5 text-[#EE7D26]">
          <CategoryIcon className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{project.fileCode}</span>
        </span>
        <span className="tabular-nums text-[#B3A38E]">
          {`CASE #${indexLabel} // ${project.category.toUpperCase()}`}
        </span>
      </div>

      <div className="relative my-3 aspect-[16/9] w-full overflow-hidden rounded-xs border border-[#3A2D22]/80 bg-[#111520]">
        {project.thumbnailSrc ? (
          /* eslint-disable-next-line @next/next/no-img-element */
          <img
            src={project.thumbnailSrc}
            alt={project.title.en}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover/card:scale-[1.03]"
          />
        ) : (
          <SchematicArtwork category={project.category} />
        )}
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_62%,rgba(10,7,5,0.42)_100%)]" />
      </div>

      <div className="flex items-center justify-between gap-2 font-mono text-[10px]">
        <span className="inline-flex items-center gap-1.5 text-[#B3A38E]">
          <span
            className={
              hasLiveDemo
                ? "h-1.5 w-1.5 rounded-full bg-[#34D399]"
                : project.confidential
                  ? "h-1.5 w-1.5 rounded-full bg-[#E0492B]"
                  : "h-1.5 w-1.5 rounded-full bg-[#F3A01E]"
            }
          />
          <span>
            {hasLiveDemo
              ? "TEMPAD AI LAB READY"
              : project.confidential
                ? "NDA ARCHITECTURE BRIEF"
                : "VERIFIED REPOSITORY"}
          </span>
        </span>
        {project.confidential && (
          <Lock className="h-3 w-3 text-[#E0492B]" aria-hidden="true" />
        )}
      </div>
    </div>
  );
}
