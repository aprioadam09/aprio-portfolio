"use client";

import { useEffect, useRef, useState } from "react";
import { FileText, Menu, Monitor, Terminal, X } from "lucide-react";
import { AatLogo } from "@/components/brand/AatLogo";
import { JakartaClock } from "@/components/layout/JakartaClock";
import { usePortfolioPreferences } from "@/context/PortfolioPreferencesContext";
import { useTemPad } from "@/context/TemPadContext";
import { navItems, pickText, shellCopy } from "@/data/i18n";
import { cn } from "@/lib/utils";

export function TopBar() {
  const { locale, crtFx, reducedMotion, toggleLocale, toggleCrtFx } =
    usePortfolioPreferences();
  const { isOpen: tempadOpen, openTemPad, toggleTemPad } = useTemPad();
  const [mobileOpen, setMobileOpen] = useState(false);
  const navTimerRef = useRef<number | null>(null);
  const navResetTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (navTimerRef.current !== null) window.clearTimeout(navTimerRef.current);
      if (navResetTimerRef.current !== null) {
        window.clearTimeout(navResetTimerRef.current);
      }
      const mainEl = document.querySelector("main");
      if (mainEl) {
        mainEl.style.opacity = "";
        mainEl.style.transition = "";
      }
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
        return;
      }
      const target = event.target as HTMLElement | null;
      const inField =
        target?.tagName === "INPUT" ||
        target?.tagName === "TEXTAREA" ||
        target?.isContentEditable;
      if (inField) return;

      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        toggleTemPad();
      } else if (event.key === "/" && !tempadOpen) {
        event.preventDefault();
        openTemPad();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [tempadOpen, openTemPad, toggleTemPad]);

  const jumpToSection = (
    event: React.MouseEvent<HTMLAnchorElement>,
    sectionId: string,
  ) => {
    event.preventDefault();
    setMobileOpen(false);
    const target = document.getElementById(sectionId);
    if (!target) return;

    const getTargetTop = () =>
      Math.max(0, target.getBoundingClientRect().top + window.scrollY - 64);

    if (navTimerRef.current !== null) window.clearTimeout(navTimerRef.current);
    if (navResetTimerRef.current !== null) {
      window.clearTimeout(navResetTimerRef.current);
    }

    const mainEl = document.querySelector("main");
    if (reducedMotion || !mainEl) {
      window.scrollTo({ top: getTargetTop(), behavior: "instant" });
      window.history.replaceState(null, "", `#${sectionId}`);
      return;
    }

    // Smooth TVA Timedoor opacity fade-warp (never breaks position:sticky and never scrubs intermediate horizontal tracks)
    mainEl.style.transition = "opacity 110ms ease-out";
    mainEl.style.opacity = "0.12";

    navTimerRef.current = window.setTimeout(() => {
      window.scrollTo({ top: getTargetTop(), behavior: "instant" });
      window.history.replaceState(null, "", `#${sectionId}`);
      mainEl.style.transition = "opacity 200ms cubic-bezier(0.22, 1, 0.36, 1)";
      mainEl.style.opacity = "1";

      navResetTimerRef.current = window.setTimeout(() => {
        mainEl.style.transition = "";
        mainEl.style.opacity = "";
      }, 210);
    }, 115);
  };

  return (
    <>
      <a
        href="#dossier"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:bg-[#EE7D26] focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:font-bold focus:text-[#14100C]"
      >
        {pickText(shellCopy.skipToContent, locale)}
      </a>

      <header className="sticky top-0 z-30 border-b border-[#3A2D22] bg-[#14100C]/95 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
          <a
            href="#dossier"
            onClick={(e) => jumpToSection(e, "dossier")}
            className="flex shrink-0 items-center py-1"
            aria-label={pickText(shellCopy.brandTitle, locale)}
          >
            <AatLogo variant="ribbon" className="h-7 w-auto" />
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-1 lg:flex"
          >
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => jumpToSection(e, item.id)}
                className="flex items-center gap-1.5 whitespace-nowrap rounded-sm px-2.5 py-2 font-mono text-xs tracking-wider text-[#B3A38E] transition-colors hover:bg-[#261E17] hover:text-[#F3EAD9]"
              >
                <span className="text-[#EE7D26]">{item.code}</span>
                <span>{pickText(item.label, locale)}</span>
              </a>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <JakartaClock />

            <button
              type="button"
              onClick={toggleLocale}
              data-testid="locale-toggle"
              className="min-h-11 min-w-11 whitespace-nowrap rounded-sm border border-[#3A2D22] bg-[#1C1611] px-2.5 font-mono text-xs font-bold tracking-wider text-[#F3EAD9] transition-colors hover:border-[#EE7D26] hover:bg-[#261E17] sm:min-h-9"
              aria-label={`Switch language, current ${locale.toUpperCase()}`}
            >
              <span className={cn(locale === "en" && "text-[#EE7D26]")}>EN</span>
              <span className="mx-1 text-[#3A2D22]">/</span>
              <span className={cn(locale === "id" && "text-[#EE7D26]")}>ID</span>
            </button>

            <button
              type="button"
              onClick={() => openTemPad()}
              data-testid="tempad-trigger"
              className="flex min-h-11 items-center gap-1.5 whitespace-nowrap rounded-sm border border-[#EE7D26] bg-[#EE7D26]/15 px-3 font-mono text-xs font-bold tracking-wider text-[#F3EAD9] transition-colors hover:bg-[#EE7D26] hover:text-[#14100C] sm:min-h-9"
            >
              <Terminal className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{pickText(shellCopy.tempadButton, locale)}</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              data-testid="mobile-menu-toggle"
              aria-expanded={mobileOpen}
              aria-label={
                mobileOpen
                  ? pickText(shellCopy.menuCloseLabel, locale)
                  : pickText(shellCopy.menuOpenLabel, locale)
              }
              className="flex h-11 w-11 items-center justify-center rounded-sm border border-[#3A2D22] bg-[#1C1611] text-[#F3EAD9] lg:hidden"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div
            data-testid="mobile-menu"
            className="border-t border-[#3A2D22] bg-[#1C1611] px-4 py-4 lg:hidden"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
              {navItems.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => jumpToSection(e, item.id)}
                  className="flex min-h-11 items-center gap-2 rounded-sm px-3 font-mono text-sm tracking-wider text-[#F3EAD9] hover:bg-[#261E17]"
                >
                  <span className="text-[#EE7D26]">{item.code}</span>
                  <span>{pickText(item.label, locale)}</span>
                </a>
              ))}
            </nav>
            <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-[#3A2D22] pt-4">
              <button
                type="button"
                onClick={toggleCrtFx}
                className="flex min-h-11 flex-1 items-center justify-center gap-2 rounded-sm border border-[#3A2D22] bg-[#14100C] px-3 font-mono text-xs text-[#F3EAD9]"
              >
                <Monitor className="h-4 w-4 text-[#EE7D26]" aria-hidden="true" />
                <span>
                  {pickText(shellCopy.crtLabel, locale)}:{" "}
                  {crtFx ? "ON" : "OFF"}
                </span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  openTemPad("dossier");
                }}
                className="flex min-h-11 flex-1 items-center justify-center gap-2 rounded-sm bg-[#EE7D26] px-3 font-mono text-xs font-bold text-[#14100C]"
              >
                <FileText className="h-4 w-4" aria-hidden="true" />
                <span>{locale === "id" ? "Lihat CV" : "View CV"}</span>
              </button>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
