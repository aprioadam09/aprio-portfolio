"use client";

import {
  getSpineY,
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

function buildSpinePath(): string {
  const pts: string[] = [];
  for (let x = 20; x <= 980; x += 16) {
    const y = getSpineY(x);
    pts.push(`${x === 20 ? "M" : "L"} ${x} ${y}`);
  }
  return pts.join(" ");
}

const SPINE_PATH_D = buildSpinePath();

function buildBranchCurve(node: TimelineNodeCoord): string {
  if (node.isMainSpine) return "";
  const startY = getSpineY(node.anchorX);
  const midX = (node.anchorX + node.x) / 2;
  return `M ${node.anchorX} ${startY} C ${midX} ${startY}, ${midX} ${node.y}, ${node.x} ${node.y}`;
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
          className="h-[190px] w-full min-w-[740px] sm:h-[215px]"
          role="img"
          aria-label="Interactive Sacred Timeline CRT Monitor"
        >
          <defs>
            <filter id="tva-glow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="2.4" result="blur" />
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
            y1="30"
            x2="980"
            y2="30"
            stroke="#E0492B"
            strokeWidth="2.4"
            opacity="0.88"
            filter="url(#tva-glow)"
          />
          <line
            x1="20"
            y1="192"
            x2="980"
            y2="192"
            stroke="#E0492B"
            strokeWidth="2.4"
            opacity="0.88"
            filter="url(#tva-glow)"
          />
          <text
            x="30"
            y="22"
            fill="#E0492B"
            fontFamily="var(--font-space-mono), monospace"
            fontSize="8.5"
            letterSpacing="1.6"
            opacity="0.85"
          >
            {pickText(timelineCopy.redlineLabel, locale)}
          </text>

          {/* Active vertical scanner cursor */}
          <line
            x1={activeNode.x}
            y1="30"
            x2={activeNode.x}
            y2="192"
            stroke="#EE7D26"
            strokeWidth="1.1"
            strokeDasharray="3 4"
            opacity="0.45"
          />

          {/* Central Luminous White-Gold Sacred Timeline Spine */}
          <path
            d={SPINE_PATH_D}
            fill="none"
            stroke="#F3A01E"
            strokeWidth="5.2"
            opacity="0.35"
            filter="url(#tva-glow)"
          />
          <path
            d={SPINE_PATH_D}
            fill="none"
            stroke="#F3EAD9"
            strokeWidth="2.3"
            filter="url(#tva-glow)"
          />

          {/* Render Branch Curves First (Anchored at exact getSpineY(anchorX)) */}
          {timelineEntries
            .filter((node) => !node.isMainSpine)
            .map((node) => {
              const isVisible = visibleEntries.some((v) => v.id === node.id);
              const isSelected = activeNode.id === node.id;
              const color = BRANCH_COLORS[node.branch];
              const curve = buildBranchCurve(node);
              return (
                <path
                  key={`curve-${node.id}`}
                  d={curve}
                  fill="none"
                  stroke={color}
                  strokeWidth={isSelected ? "2.8" : "1.8"}
                  opacity={isVisible ? (isSelected ? 1 : 0.8) : 0.16}
                  filter={isSelected ? "url(#tva-glow)" : undefined}
                />
              );
            })}

          {/* Render Interactive Milestone Nodes */}
          {timelineEntries.map((node) => {
            const isVisible = visibleEntries.some((v) => v.id === node.id);
            const isSelected = activeNode.id === node.id;
            const color = BRANCH_COLORS[node.branch];
            const labelY = node.isMainSpine
              ? node.y + 20
              : node.y < 110
                ? node.y - 11
                : node.y + 17;

            return (
              <g
                key={node.id}
                opacity={isVisible ? 1 : 0.18}
                className="cursor-pointer"
                onClick={() => isVisible && onSelectNode(node.id)}
              >
                {isSelected && (
                  <circle
                    cx={node.x}
                    cy={node.y}
                    r={node.isMainSpine ? "11.5" : "10"}
                    fill="none"
                    stroke={color}
                    strokeWidth="1.6"
                    opacity="0.88"
                    className="pointer-events-none"
                  />
                )}
                <circle
                  cx={node.x}
                  cy={node.y}
                  r={
                    isSelected
                      ? node.isMainSpine
                        ? "6.5"
                        : "5.5"
                      : node.isMainSpine
                        ? "5"
                        : "4"
                  }
                  fill={isSelected ? "#F3EAD9" : color}
                  stroke="#12100C"
                  strokeWidth="1.7"
                  filter="url(#tva-glow)"
                  className="pointer-events-none"
                />

                <circle
                  cx={node.x}
                  cy={node.y}
                  r="17"
                  fill="transparent"
                  data-testid={`timeline-node-${node.id}`}
                />

                <text
                  x={node.x}
                  y={labelY}
                  textAnchor="middle"
                  fill={isSelected ? "#F3EAD9" : "#B3A38E"}
                  fontFamily="var(--font-space-mono), monospace"
                  fontSize={isSelected ? "9.5" : "8.2"}
                  fontWeight={isSelected ? "700" : "400"}
                >
                  {node.shortLabel}
                </text>
              </g>
            );
          })}

          <text
            x="965"
            y="210"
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
