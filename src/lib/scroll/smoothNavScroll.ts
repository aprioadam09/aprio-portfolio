let activeRafId: number | null = null;
let activeCleanup: (() => void) | null = null;

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function getCurrentAnchorSection(): HTMLElement | null {
  const ids = ["dossier", "capabilities", "timeline", "archives", "contact"];
  const focusY = window.innerHeight * 0.4;
  for (const id of ids) {
    const el = document.getElementById(id);
    if (!el) continue;
    const rect = el.getBoundingClientRect();
    if (rect.top <= focusY && rect.bottom >= focusY) return el;
  }
  return document.getElementById("dossier");
}

function restoreBypassKeepingAnchor(anchor: HTMLElement | null) {
  const docEl = document.documentElement;
  if (docEl.dataset.navBypass !== "true") return;

  const topBefore = anchor ? anchor.getBoundingClientRect().top : 0;
  delete docEl.dataset.navBypass;

  if (anchor) {
    const delta = anchor.getBoundingClientRect().top - topBefore;
    if (Math.abs(delta) > 0.5) {
      window.scrollTo({
        top: Math.max(0, window.scrollY + delta),
        behavior: "instant",
      });
    }
  }
}

/**
 * Pure smooth scroll animation for navbar navigation that temporarily collapses
 * tall pinned horizontal runways (SEC-03 & SEC-04) with zero visual jump
 * via synchronous scroll-anchor compensation before browser paint.
 */
export function smoothScrollToSection(
  sectionId: string,
  reducedMotion = false,
) {
  const target = document.getElementById(sectionId);
  if (!target) return;

  // Cancel any in-progress navbar scroll cleanly
  if (activeRafId !== null) {
    cancelAnimationFrame(activeRafId);
    activeRafId = null;
  }
  activeCleanup?.();
  activeCleanup = null;

  const docEl = document.documentElement;
  const startAnchor = getCurrentAnchorSection();
  const startAnchorTopBefore = startAnchor
    ? startAnchor.getBoundingClientRect().top
    : 0;

  // 1. Synchronously collapse pinned runways before paint & compensate current scroll
  docEl.dataset.navBypass = "true";
  if (startAnchor) {
    const startDelta =
      startAnchor.getBoundingClientRect().top - startAnchorTopBefore;
    if (Math.abs(startDelta) > 0.5) {
      window.scrollTo({
        top: Math.max(0, window.scrollY + startDelta),
        behavior: "instant",
      });
    }
  }

  const startY = window.scrollY;
  const destY = Math.max(
    0,
    target.getBoundingClientRect().top + window.scrollY - 64,
  );
  window.history.replaceState(null, "", `#${sectionId}`);

  if (reducedMotion || Math.abs(destY - startY) < 4) {
    window.scrollTo({ top: destY, behavior: "instant" });
    restoreBypassKeepingAnchor(target);
    return;
  }

  const distance = destY - startY;
  const duration = Math.min(680, Math.max(360, Math.abs(distance) * 0.22));
  const startTime = performance.now();

  const finish = (anchor: HTMLElement | null) => {
    if (activeRafId !== null) {
      cancelAnimationFrame(activeRafId);
      activeRafId = null;
    }
    window.removeEventListener("wheel", onUserInterrupt);
    window.removeEventListener("touchstart", onUserInterrupt);
    activeCleanup = null;
    restoreBypassKeepingAnchor(anchor);
  };

  const onUserInterrupt = () => {
    finish(getCurrentAnchorSection());
  };

  window.addEventListener("wheel", onUserInterrupt, { passive: true });
  window.addEventListener("touchstart", onUserInterrupt, { passive: true });
  activeCleanup = () => {
    window.removeEventListener("wheel", onUserInterrupt);
    window.removeEventListener("touchstart", onUserInterrupt);
  };

  const step = (now: number) => {
    const elapsed = now - startTime;
    const progress = Math.min(1, elapsed / duration);
    const eased = easeInOutCubic(progress);
    window.scrollTo({
      top: startY + distance * eased,
      behavior: "instant",
    });

    if (progress < 1) {
      activeRafId = requestAnimationFrame(step);
    } else {
      finish(target);
    }
  };

  activeRafId = requestAnimationFrame(step);
}
