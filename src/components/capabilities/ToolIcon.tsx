interface ToolIconProps {
  iconKey: string;
  className?: string;
}

const MONOGRAM_BADGES: Record<string, string> = {
  python: "PY",
  pytorch: "PT",
  tensorflow: "TF",
  onnx: "OX",
  opencv: "CV",
  mediapipe: "MP",
  yolo: "YL",
  ollama: "OL",
  qdrant: "QD",
  fastapi: "FA",
  postgres: "PG",
  sqlite: "SQ",
  mysql: "MY",
  typescript: "TS",
  nextjs: "NX",
  react: "RC",
  tailwind: "TW",
  docker: "DK",
  vercel: "VC",
  cloudflare: "CF",
  n8n: "N8",
  cpp: "C+",
  arduino: "AR",
  stm32: "ST",
  mqtt: "MQ",
  nodered: "NR",
  remotion: "RM",
  premiere: "PR",
  photoshop: "PS",
  canva: "CN",
};

export function ToolIcon({ iconKey, className = "h-7 w-7" }: ToolIconProps) {
  switch (iconKey) {
    case "python":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
          <path d="M12 3c-3 0-4 1.2-4 3v2h5v1H7c-2.2 0-4 1.5-4 4s1.5 4 3.5 4H8v-2.2C8 13 9.4 12 11.2 12h3.6c1.5 0 2.7-1.2 2.7-2.7V6c0-1.8-1.5-3-5.5-3Z" />
          <path d="M12 21c3 0 4-1.2 4-3v-2h-5v-1h6c2.2 0 4-1.5 4-4s-1.5-4-3.5-4H16v2.2c0 1.8-1.4 2.8-3.2 2.8H9.2C7.7 12 6.5 13.2 6.5 14.7V18c0 1.8 1.5 3 5.5 3Z" />
          <circle cx="10" cy="6" r="0.8" fill="currentColor" />
          <circle cx="14" cy="18" r="0.8" fill="currentColor" />
        </svg>
      );
    case "react":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
          <circle cx="12" cy="12" r="2" fill="currentColor" />
          <ellipse cx="12" cy="12" rx="9" ry="3.8" />
          <ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(120 12 12)" />
        </svg>
      );
    case "nextjs":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
          <circle cx="12" cy="12" r="9" />
          <path d="M8.5 16V8.5L17 19" />
          <path d="M15.5 8.5V13" />
        </svg>
      );
    case "vercel":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
          <polygon points="12,4 21,19 3,19" />
        </svg>
      );
    case "docker":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
          <rect x="4" y="10" width="3" height="2.5" />
          <rect x="8" y="10" width="3" height="2.5" />
          <rect x="12" y="10" width="3" height="2.5" />
          <rect x="8" y="6.8" width="3" height="2.5" />
          <rect x="12" y="6.8" width="3" height="2.5" />
          <path d="M2.5 13.5h15.5c1.5 0 2.5-.8 3-1.8.8.4 1.2 1.1 1 2-.5 2.8-3 5.3-8.5 5.3-6 0-10-2-11-5.5Z" />
        </svg>
      );
    case "opencv":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <circle cx="12" cy="6.5" r="3" />
          <circle cx="6.8" cy="16.2" r="3" />
          <circle cx="17.2" cy="16.2" r="3" />
        </svg>
      );
    case "arduino":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
          <path d="M7.5 8C4.8 8 3 9.8 3 12s1.8 4 4.5 4c2.5 0 4-2 4.5-4 .5-2 2-4 4.5-4 2.7 0 4.5 1.8 4.5 4s-1.8 4-4.5 4c-2.5 0-4-2-4.5-4-.5-2-2-4-4.5-4Z" />
          <path d="M6 12h3M15 12h3M16.5 10.5v3" />
        </svg>
      );
    case "mqtt":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
          <rect x="4" y="4" width="16" height="16" rx="2" />
          <path d="M7 17a3 3 0 0 1 3-3" />
          <path d="M7 13a7 7 0 0 1 7-7" />
          <circle cx="8" cy="16" r="1" fill="currentColor" />
        </svg>
      );
    case "tailwind":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
          <path d="M6 10c1-2.5 2.8-3.5 5-3.5 3.2 0 3.8 2.4 5.5 2.8 1.2.3 2.2-.1 3-1.3-1 2.5-2.8 3.5-5 3.5-3.2 0-3.8-2.4-5.5-2.8-1.2-.3-2.2.1-3 1.3Z" />
          <path d="M4 16c1-2.5 2.8-3.5 5-3.5 3.2 0 3.8 2.4 5.5 2.8 1.2.3 2.2-.1 3-1.3-1 2.5-2.8 3.5-5 3.5-3.2 0-3.8-2.4-5.5-2.8-1.2-.3-2.2.1-3 1.3Z" />
        </svg>
      );
    default: {
      const code = MONOGRAM_BADGES[iconKey] ?? iconKey.slice(0, 2).toUpperCase();
      return (
        <svg viewBox="0 0 28 28" className={className} aria-hidden="true">
          <path
            d="M 5 2 H 23 L 26 5 V 23 L 23 26 H 5 L 2 23 V 5 Z"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
          />
          <text
            x="14"
            y="18"
            textAnchor="middle"
            fill="currentColor"
            fontFamily="var(--font-space-mono), monospace"
            fontSize="10.5"
            fontWeight="700"
          >
            {code}
          </text>
        </svg>
      );
    }
  }
}
