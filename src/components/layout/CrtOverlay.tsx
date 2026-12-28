"use client";

import { usePortfolioPreferences } from "@/context/PortfolioPreferencesContext";

export function CrtOverlay() {
  const { crtFx, reducedMotion } = usePortfolioPreferences();

  if (!crtFx || reducedMotion) {
    return null;
  }

  return (
    <div
      aria-hidden="true"
      data-testid="crt-overlay"
      className="pointer-events-none fixed inset-0 z-40"
    >
      <div className="crt-scanlines absolute inset-0 opacity-75" />
      <div className="crt-vignette absolute inset-0" />
    </div>
  );
}
