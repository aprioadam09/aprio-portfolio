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
          <path
            d="M5.4 3.6C4.2 2.9 3 3.8 3 5.2v13.6c0 1.4 1.2 2.3 2.4 1.6l12.2-6.8c1.2-.7 1.2-2.5 0-3.2L5.4 3.6Z"
            opacity="0.35"
          />
          <path d="M8.8 5.2C7.6 4.5 6.4 5.4 6.4 6.8v10.4c0 1.4 1.2 2.3 2.4 1.6l9.6-5.2c1.2-.7 1.2-2.5 0-3.2L8.8 5.2Z" />
        </svg>
      );
    case "canopen":
      return (
        <svg
          viewBox="0 0 24 24"
          className={className}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <line x1="3" y1="8" x2="21" y2="8" />
          <line x1="3" y1="16" x2="21" y2="16" />
          <circle cx="8" cy="8" r="2.2" fill="currentColor" />
          <circle cx="16" cy="16" r="2.2" fill="currentColor" />
          <path d="M8 10.2V16M16 8v5.8" />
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
