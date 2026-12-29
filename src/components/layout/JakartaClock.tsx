"use client";

import { useEffect, useState } from "react";

function formatJakartaTime(date: Date): string {
  return new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Jakarta",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  }).format(date);
}

/**
 * Isolated clock component so 1s ticks never re-render the entire TopBar,
 * and pauses automatically while the browser tab is hidden.
 */
export function JakartaClock() {
  const [clock, setClock] = useState("--:--:--");

  useEffect(() => {
    const updateClock = () => {
      if (!document.hidden) {
        setClock(formatJakartaTime(new Date()));
      }
    };
    const onVisibility = () => {
      if (!document.hidden) setClock(formatJakartaTime(new Date()));
    };

    updateClock();
    const timer = window.setInterval(updateClock, 1000);
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      window.clearInterval(timer);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return (
    <div
      data-testid="jakarta-clock"
      className="hidden items-center gap-1.5 whitespace-nowrap border border-[#3A2D22] bg-[#1C1611] px-2.5 py-1.5 font-mono text-[11px] text-[#B3A38E] tabular-nums md:flex"
    >
      <span
        className="h-1.5 w-1.5 rounded-full bg-[#34D399]"
        aria-hidden="true"
      />
      <span>{clock}</span>
      <span className="text-[#EE7D26]">WIB</span>
    </div>
  );
}
