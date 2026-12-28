import { TECH_ICON_PATHS } from "@/data/techIconPaths";

interface ToolIconProps {
  iconKey: string;
  className?: string;
}

export function ToolIcon({ iconKey, className = "h-5 w-5" }: ToolIconProps) {
  const brandPath = TECH_ICON_PATHS[iconKey];

  if (brandPath) {
    return (
      <svg
        viewBox="0 0 24 24"
        className={className}
        fill="currentColor"
        aria-hidden="true"
      >
        <path d={brandPath} />
      </svg>
    );
  }

  switch (iconKey) {
    case "remotion":
      return (
        <svg
          viewBox="0 0 24 24"
          className={className}
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M5.4 3.6C4.2 2.9 3 3.8 3 5.2v13.6c0 1.4 1.2 2.3 2.4 1.6l12.2-6.8c1.2-.7 1.2-2.5 0-3.2L5.4 3.6Z" opacity="0.35" />
          <path d="M8.8 5.2C7.6 4.5 6.4 5.4 6.4 6.8v10.4c0 1.4 1.2 2.3 2.4 1.6l9.6-5.2c1.2-.7 1.2-2.5 0-3.2L8.8 5.2Z" />
        </svg>
      );
    case "premiere":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect
            x="2"
            y="2"
            width="20"
            height="20"
            rx="4"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
          />
          <text
            x="12"
            y="16"
            textAnchor="middle"
            fill="currentColor"
            fontFamily="var(--font-plus-jakarta-sans), sans-serif"
            fontSize="10.5"
            fontWeight="800"
          >
            Pr
          </text>
        </svg>
      );
    case "photoshop":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect
            x="2"
            y="2"
            width="20"
            height="20"
            rx="4"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
          />
          <text
            x="12"
            y="16"
            textAnchor="middle"
            fill="currentColor"
            fontFamily="var(--font-plus-jakarta-sans), sans-serif"
            fontSize="10.5"
            fontWeight="800"
          >
            Ps
          </text>
        </svg>
      );
    case "canva":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <circle
            cx="12"
            cy="12"
            r="9.5"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
          />
          <path
            d="M15.4 9.2c-.8-1.1-2-1.7-3.4-1.7-2.6 0-4.6 2-4.6 4.5s2 4.5 4.6 4.5c1.5 0 2.8-.7 3.6-1.9"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect
            x="3"
            y="3"
            width="18"
            height="18"
            rx="3"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
          />
          <circle cx="12" cy="12" r="3" fill="currentColor" />
        </svg>
      );
  }
}
