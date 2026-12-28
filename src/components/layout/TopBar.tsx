"use client";

import { useEffect, useState } from "react";
import { Download, Menu, Monitor, Terminal, X } from "lucide-react";
import { AatLogo } from "@/components/brand/AatLogo";
import { usePortfolioPreferences } from "@/context/PortfolioPreferencesContext";
import { navItems, pickText, shellCopy } from "@/data/i18n";
import { cn } from "@/lib/utils";

function formatJakartaTime(date: Date): string {
  return new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Jakarta",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  }).format(date);
}

export function TopBar() {
  const { locale, crtFx, toggleLocale, toggleCrtFx } =
    usePortfolioPreferences();
  const [clock, setClock] = useState("--:--:--");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [tempadPreviewOpen, setTempadPreviewOpen] = useState(false);

  useEffect(() => {
    const updateClock = () => setClock(formatJakartaTime(new Date()));
    updateClock();
    const timer = window.setInterval(updateClock, 1000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
        setTempadPreviewOpen(false);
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
        setTempadPreviewOpen((prev) => !prev);
      } else if (event.key === "/" && !tempadPreviewOpen) {
        event.preventDefault();
        setTempadPreviewOpen(true);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [tempadPreviewOpen]);

  return (
    <>
      <a
        href="#dossier"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:bg-[#EE7D26] focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:font-bold focus:text-[#14100C]"
      >
        {pickText(shellCopy.skipToContent, locale)}
      </a>

      <header className="sticky top-0 z-30 border-b border-[#3A2D22] bg-[#14100C]/95 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
          <a
            href="#dossier"
            className="flex shrink-0 items-center gap-3 py-1"
            aria-label={pickText(shellCopy.brandTitle, locale)}
          >
            <AatLogo variant="ribbon" className="h-7 w-auto" />
            <span className="hidden font-mono text-[11px] tracking-[0.2em] text-[#B3A38E] xl:inline">
              CHRONICLE//OS
            </span>
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-1 lg:flex"
          >
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="flex items-center gap-1.5 rounded-sm px-2.5 py-2 font-mono text-xs tracking-wider text-[#B3A38E] transition-colors hover:bg-[#261E17] hover:text-[#F3EAD9]"
              >
                <span className="text-[#EE7D26]">{item.code}</span>
                <span>{pickText(item.label, locale)}</span>
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <div
              data-testid="jakarta-clock"
              className="hidden items-center gap-1.5 border border-[#3A2D22] bg-[#1C1611] px-2.5 py-1.5 font-mono text-[11px] text-[#B3A38E] tabular-nums md:flex"
            >
              <span
                className="h-1.5 w-1.5 rounded-full bg-[#34D399]"
                aria-hidden="true"
              />
              <span>{clock}</span>
              <span className="text-[#EE7D26]">WIB</span>
            </div>

            <button
              type="button"
              onClick={toggleLocale}
              data-testid="locale-toggle"
              className="min-h-11 min-w-11 rounded-sm border border-[#3A2D22] bg-[#1C1611] px-2.5 font-mono text-xs font-bold tracking-wider text-[#F3EAD9] transition-colors hover:border-[#EE7D26] hover:bg-[#261E17] sm:min-h-9"
              aria-label={`Switch language, current ${locale.toUpperCase()}`}
            >
              <span className={cn(locale === "en" && "text-[#EE7D26]")}>EN</span>
              <span className="mx-1 text-[#3A2D22]">/</span>
              <span className={cn(locale === "id" && "text-[#EE7D26]")}>ID</span>
            </button>

            <button
              type="button"
              onClick={toggleCrtFx}
              data-testid="crt-toggle"
              aria-pressed={crtFx}
              className={cn(
                "hidden min-h-9 items-center gap-1.5 rounded-sm border px-2.5 font-mono text-xs transition-colors sm:flex",
                crtFx
                  ? "border-[#EE7D26]/60 bg-[#261E17] text-[#F3EAD9]"
                  : "border-[#3A2D22] bg-[#1C1611] text-[#B3A38E] hover:text-[#F3EAD9]",
              )}
            >
              <Monitor className="h-3.5 w-3.5 text-[#EE7D26]" aria-hidden="true" />
              <span>{pickText(shellCopy.crtLabel, locale)}</span>
              <span className="text-[#EE7D26]">
                {crtFx
                  ? pickText(shellCopy.statusOn, locale)
                  : pickText(shellCopy.statusOff, locale)}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setTempadPreviewOpen(true)}
              data-testid="tempad-trigger"
              className="flex min-h-11 items-center gap-1.5 rounded-sm border border-[#EE7D26] bg-[#EE7D26]/15 px-3 font-mono text-xs font-bold tracking-wider text-[#F3EAD9] transition-colors hover:bg-[#EE7D26] hover:text-[#14100C] sm:min-h-9"
            >
              <Terminal className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{pickText(shellCopy.tempadButton, locale)}</span>
            </button>

            <a
              href="/assets/CV_Aprio_Adam_Triansyah.pdf"
              download="CV_Aprio_Adam_Triansyah.pdf"
              className="hidden min-h-9 items-center gap-1.5 rounded-sm bg-[#EE7D26] px-3 font-mono text-xs font-bold tracking-wider text-[#14100C] transition-colors hover:bg-[#F3A01E] md:flex"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{pickText(shellCopy.downloadCv, locale)}</span>
            </a>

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
                  onClick={() => setMobileOpen(false)}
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
                  {crtFx
                    ? pickText(shellCopy.statusOn, locale)
                    : pickText(shellCopy.statusOff, locale)}
                </span>
              </button>
              <a
                href="/assets/CV_Aprio_Adam_Triansyah.pdf"
                download="CV_Aprio_Adam_Triansyah.pdf"
                className="flex min-h-11 flex-1 items-center justify-center gap-2 rounded-sm bg-[#EE7D26] px-3 font-mono text-xs font-bold text-[#14100C]"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>{pickText(shellCopy.downloadCv, locale)}</span>
              </a>
            </div>
          </div>
        )}
      </header>

      {tempadPreviewOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="tempad-standby-title"
          data-testid="tempad-standby-modal"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#14100C]/80 p-4 backdrop-blur-xs"
          onClick={() => setTempadPreviewOpen(false)}
        >
          <div
            className="w-full max-w-lg rounded-xl border-2 border-[#EE7D26] bg-[#1C1611] p-6 shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 border-b border-[#3A2D22] pb-3">
              <h2
                id="tempad-standby-title"
                className="font-mono text-sm font-bold tracking-wider text-[#EE7D26]"
              >
                {pickText(shellCopy.tempadPlaceholderTitle, locale)}
              </h2>
              <button
                type="button"
                onClick={() => setTempadPreviewOpen(false)}
                aria-label={pickText(shellCopy.closeConsole, locale)}
                className="flex h-9 w-9 items-center justify-center rounded-sm border border-[#3A2D22] text-[#F3EAD9] hover:border-[#EE7D26]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-[#F3EAD9]">
              {pickText(shellCopy.tempadPlaceholderBody, locale)}
            </p>
            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={() => setTempadPreviewOpen(false)}
                className="min-h-11 rounded-sm bg-[#EE7D26] px-4 font-mono text-xs font-bold tracking-wider text-[#14100C] hover:bg-[#F3A01E]"
              >
                {pickText(shellCopy.closeConsole, locale)}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
