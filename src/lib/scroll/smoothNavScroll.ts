let activeRafId: number | null = null;
let activeCleanup: (() => void) | null = null;

function easeOutQuart(t: number): number {
  return 1 - Math.pow(1 - t, 4);
}

/**
 * Pattern 1 (alfin.codes standard): pure smooth scroll animation keeping all
 * pinned section heights intact (zero layout reflow, zero ghosting, zero jitter).
 */
export function smoothScrollToSection(
  sectionId: string,
  reducedMotion = false,
) {
  const target = document.getElementById(sectionId);
  if (!target) return;

  if (activeRafId !== null) {
    cancelAnimationFrame(activeRafId);
    activeRafId = null;
  }
  activeCleanup?.();
  activeCleanup = null;

  const startY = window.scrollY;
  const destY = Math.max(
    0,
    target.getBoundingClientRect().top + window.scrollY - 64,
  );
  window.history.replaceState(null, "", `#${sectionId}`);

  if (reducedMotion || Math.abs(destY - startY) < 4) {
    window.scrollTo({ top: destY, behavior: "instant" });
    return;
  }

  const distance = destY - startY;
  const duration = Math.min(1100, Math.max(480, Math.abs(distance) * 0.14));
  const startTime = performance.now();

  const stop = () => {
    if (activeRafId !== null) {
      cancelAnimationFrame(activeRafId);
      activeRafId = null;
    }
    window.removeEventListener("wheel", stop);
    window.removeEventListener("touchstart", stop);
    activeCleanup = null;
  };

  window.addEventListener("wheel", stop, { passive: true });
  window.addEventListener("touchstart", stop, { passive: true });
  activeCleanup = stop;

  const step = (now: number) => {
    const elapsed = now - startTime;
    const progress = Math.min(1, elapsed / duration);
    const eased = easeOutQuart(progress);
    window.scrollTo({
      top: startY + distance * eased,
      behavior: "instant",
    });

    if (progress < 1) {
      activeRafId = requestAnimationFrame(step);
    } else {
      stop();
    }
  };

  activeRafId = requestAnimationFrame(step);
}
