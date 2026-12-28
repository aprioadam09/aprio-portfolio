import { cn } from "@/lib/utils";

interface AatLogoProps {
  variant?: "ribbon" | "badge" | "mono";
  className?: string;
}

export function AatLogo({ variant = "ribbon", className }: AatLogoProps) {
  if (variant === "badge") {
    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 320 180"
        className={cn("h-10 w-auto", className)}
        role="img"
        aria-label="AAT CRT Badge Logo"
      >
        <rect x="10" y="14" width="300" height="152" rx="22" fill="#1C1510" />
        <path
          fill="#EE7D26"
          fillRule="evenodd"
          d="M 32 14 H 288 A 22 22 0 0 1 310 36 V 144 A 22 22 0 0 1 288 166 H 32 A 22 22 0 0 1 10 144 V 36 A 22 22 0 0 1 32 14 Z M 34 25 A 11 11 0 0 0 23 36 V 144 A 11 11 0 0 0 34 155 H 286 A 11 11 0 0 0 297 144 V 36 A 11 11 0 0 0 286 25 Z"
        />
        <g transform="translate(36.7, 45) scale(0.90)">
          <polygon fill="#94350C" points="22.5,50 0,100 31,100 38,84.4" />
          <polygon fill="#F08222" points="45,0 90,100 45,100 22.5,50" />
          <polygon fill="#94350C" points="118.5,50 96,100 127,100 134,84.4" />
          <polygon fill="#F08222" points="141,0 186,100 141,100 118.5,50" />
          <polygon fill="#F08222" points="150,0 190,0 190,44 169.8,44" />
          <rect fill="#F08222" x="195" y="0" width="30" height="100" />
          <polygon fill="#F08222" points="230,0 274,0 230,44" />
        </g>
      </svg>
    );
  }

  if (variant === "mono") {
    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 320 140"
        className={cn("h-8 w-auto", className)}
        role="img"
        aria-label="AAT Monochrome Logo"
      >
        <g transform="translate(23, 20)" fill="currentColor">
          <polygon points="19.5,56.5 0,100 28.5,100 34.5,86.7" />
          <polygon points="45,0 90,100 45,100 22.5,50" />
          <polygon points="115.5,56.5 96,100 124.5,100 130.5,86.7" />
          <polygon points="141,0 186,100 141,100 118.5,50" />
          <polygon points="150,0 190,0 190,44 169.8,44" />
          <rect x="195" y="0" width="30" height="100" />
          <polygon points="230,0 274,0 230,44" />
        </g>
      </svg>
    );
  }

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 320 140"
      className={cn("h-8 w-auto", className)}
      role="img"
      aria-label="AAT Ribbon Logo"
    >
      <g transform="translate(23, 20)">
        <polygon fill="#8E320B" points="22.5,50 0,100 31,100 38,84.4" />
        <polygon fill="#EE7D26" points="45,0 90,100 45,100 22.5,50" />
        <polygon fill="#8E320B" points="118.5,50 96,100 127,100 134,84.4" />
        <polygon fill="#EE7D26" points="141,0 186,100 141,100 118.5,50" />
        <polygon fill="#EE7D26" points="150,0 190,0 190,44 169.8,44" />
        <rect fill="#EE7D26" x="195" y="0" width="30" height="100" />
        <polygon fill="#EE7D26" points="230,0 274,0 230,44" />
      </g>
    </svg>
  );
}
