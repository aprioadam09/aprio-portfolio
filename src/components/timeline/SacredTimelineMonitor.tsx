"use client";

import {
  timelineCopy,
  timelineEntries,
  type TimelineNodeCoord,
} from "@/data/timeline";
import { pickText } from "@/data/i18n";
import type { Locale, TimelineBranch } from "@/types/portfolio";

export const BRANCH_COLORS: Record<TimelineBranch, string> = {
  work: "#F3A01E",
  education: "#F3EAD9",
  "awards-org": "#34D399",
};

function buildBranchCurve(node: TimelineNodeCoord): string {
  if (node.branch === "education") return "";
  const midX = (node.anchorX + node.x) / 2;
  return `M ${node.anchorX} 110 C ${midX} 110, ${midX} ${node.y}, ${node.x} ${node.y}`;
}

interface SacredTimelineMonitorProps {
  locale: Locale;
  visibleEntries: TimelineNodeCoord[];
  activeNode: TimelineNodeCoord;
  onSelectNode: (nodeId: string) => void;
}

export function SacredTimelineMonitor({
  locale,
  visibleEntries,
  activeNode,
  onSelectNode,
}: SacredTimelineMonitorProps) {
  return (
    <div className="rounded-[24px] border-[3px] border-[#5E4D3B] bg-[#191510] p-2.5 shadow-[0_18px_45px_rgba(0,0,0,0.65)] sm:rounded-[30px] sm:p-3.5">
      <div className="relative overflow-x-auto rounded-[18px] border border-[#3A2D22] bg-[#12100C] shadow-[inset_0_0_48px_rgba(0,0,0,0.9)] sm:rounded-[22px]">
        <svg
          viewBox="0 0 1000 220"
          className="h-[190px] w-full min-w-[680px] sm:h-[215px]"
          role="img"
          aria-label="Interactive Sacred Timeline CRT Monitor"
        >
          <defs>
            <filter id="tva-glow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="2.6" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {[55, 110, 165].map((gy) => (
            <line
              key={gy}
              x1="20"
              y1={gy}
              x2="980"
              y2={gy}
              stroke="#3A2D22"
              strokeWidth="0.8"
              strokeDasharray="4 6"
              opacity="0.55"
            />
          ))}

          <line
            x1="20"
            y1="34"
            x2="980"
            y2="34"
            stroke="#E0492B"
            strokeWidth="2.4"
            opacity="0.88"
            filter="url(#tva-glow)"
          />
          <line
            x1="20"
            y1="186"
            x2="980"
            y2="186"
            stroke="#E0492B"
            strokeWidth="2.4"
            opacity="0.88"
            filter="url(#tva-glow)"
          />
          <text
            x="30"
            y="26"
            fill="#E0492B"
            fontFamily="var(--font-space-mono), monospace"
            fontSize="8.5"
            letterSpacing="1.6"
            opacity="0.85"
          >
            {pickText(timelineCopy.redlineLabel, locale)}
          </text>

          <path
            d="M 145 110 C 190 92, 235 76, 275 44 M 415 110 C 460 88, 515 62, 555 24 M 640 110 C 685 135, 730 162, 775 198 M 760 110 C 810 132, 855 154, 910 176"
            fill="none"
            stroke="#EE7D26"
            strokeWidth="1.3"
            opacity="0.32"
          />

          {/* Active vertical scanner cursor tracking current milestone */}
          <line
            x1={activeNode.x}
            y1="34"
            x2={activeNode.x}
            y2="186"
            stroke="#EE7D26"
            strokeWidth="1.1"
            strokeDasharray="3 4"
            opacity="0.45"
          />

          <path
            d="M 20 112 C 130 104, 210 116, 320 109 C 430 102, 520 116, 650 108 C 770 101, 860 114, 980 108"
            fill="none"
            stroke="#F3A01E"
            strokeWidth="5"
            opacity="0.35"
            filter="url(#tva-glow)"
          />
          <path
            d="M 20 112 C 130 104, 210 116, 320 109 C 430 102, 520 116, 650 108 C 770 101, 860 114, 980 108"
            fill="none"
            stroke="#F3EAD9"
            strokeWidth="2.2"
            filter="url(#tva-glow)"
          />

          {timelineEntries.map((node) => {
            const isVisible = visibleEntries.some((v) => v.id === node.id);
            const isSelected = activeNode.id === node.id;
            const color = BRANCH_COLORS[node.branch];
            const curve = buildBranchCurve(node);
            const labelY =
              node.branch === "work"
                ? node.y - 13
                : node.branch === "awards-org"
                  ? node.y + 18
                  : node.y + 22;

            return (
              <g
                key={node.id}
                opacity={isVisible ? 1 : 0.18}
                className="cursor-pointer"
                onClick={() => isVisible && onSelectNode(node.id)}
              >
                {curve && (
                  <path
                    d={curve}
                    fill="none"
                    stroke={color}
                    strokeWidth={isSelected ? "3.2" : "2"}
                    filter={isSelected ? "url(#tva-glow)" : undefined}
                  />
                )}

                {isSelected && (
                  <circle
                    cx={node.x}
                    cy={node.y}
                    r="11.5"
                    fill="none"
                    stroke={color}
                    strokeWidth="1.6"
                    opacity="0.85"
                    className="pointer-events-none"
                  />
                )}
                <circle
                  cx={node.x}
                  cy={node.y}
                  r={isSelected ? "6.5" : "4.8"}
                  fill={isSelected ? "#F3EAD9" : color}
                  stroke="#12100C"
                  strokeWidth="1.8"
                  filter="url(#tva-glow)"
                  className="pointer-events-none"
                />

                <circle
                  cx={node.x}
                  cy={node.y}
                  r="18"
                  fill="transparent"
                  data-testid={`timeline-node-${node.id}`}
                />

                <text
                  x={node.x}
                  y={labelY}
                  textAnchor="middle"
                  fill={isSelected ? "#F3EAD9" : "#B3A38E"}
                  fontFamily="var(--font-space-mono), monospace"
                  fontSize={isSelected ? "10" : "8.8"}
                  fontWeight={isSelected ? "700" : "400"}
                >
                  {node.shortLabel}
                </text>
              </g>
            );
          })}

          <text
            x="965"
            y="206"
            textAnchor="end"
            fill="#EE7D26"
            fontFamily="var(--font-space-mono), monospace"
            fontSize="10"
            fontWeight="700"
            letterSpacing="2"
            opacity="0.85"
          >
            AAT
          </text>
        </svg>
      </div>
    </div>
  );
}
