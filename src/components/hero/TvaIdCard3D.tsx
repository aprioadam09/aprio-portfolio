"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import { Check, Copy, ExternalLink, Mail, RotateCw } from "lucide-react";
import { AatLogo } from "@/components/brand/AatLogo";
import { usePortfolioPreferences } from "@/context/PortfolioPreferencesContext";
import { idCardCopy } from "@/data/hero";
import { pickText } from "@/data/i18n";
import { LINKEDIN_QR_PATH, LINKEDIN_QR_SIZE } from "@/data/linkedinQr";
import { profileData } from "@/data/profile";

export function TvaIdCard3D() {
  const { locale, reducedMotion } = usePortfolioPreferences();
  const [isFlipped, setIsFlipped] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50 });
  const [copied, setCopied] = useState(false);

  const tiltRafRef = useRef<number | null>(null);
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (tiltRafRef.current !== null) cancelAnimationFrame(tiltRafRef.current);
      if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current);
    };
  }, []);

  const handlePointerMove = (event: MouseEvent<HTMLDivElement>) => {
    if (reducedMotion || isFlipped) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;
    const ry = (px - 0.5) * 18;
    const rx = (0.5 - py) * 18;
    if (tiltRafRef.current !== null) cancelAnimationFrame(tiltRafRef.current);
    tiltRafRef.current = requestAnimationFrame(() => {
      tiltRafRef.current = null;
      setTilt({ rx, ry, gx: px * 100, gy: py * 100 });
    });
  };

  const resetTilt = () => {
    if (tiltRafRef.current !== null) {
      cancelAnimationFrame(tiltRafRef.current);
      tiltRafRef.current = null;
    }
    setTilt({ rx: 0, ry: 0, gx: 50, gy: 50 });
  };

  const handleFlip = () => {
    resetTilt();
    setIsFlipped((prev) => !prev);
  };

  const handleCopyEmail = async (event: MouseEvent<HTMLButtonElement>) => {
    event.stopPropagation();
    try {
      await navigator.clipboard.writeText(profileData.email);
      setCopied(true);
      if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current);
      copyTimerRef.current = window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const cardTransform = reducedMotion
    ? isFlipped
      ? "rotateY(180deg)"
      : "none"
    : `rotateX(${tilt.rx.toFixed(2)}deg) rotateY(${(isFlipped ? 180 : tilt.ry).toFixed(2)}deg)`;

  return (
    <div className="flex flex-col items-center">
      <div
        className="relative w-[272px] sm:w-[300px]"
        style={{ perspective: "1100px" }}
        onMouseMove={handlePointerMove}
        onMouseLeave={resetTilt}
      >
        <div
          data-testid="tva-id-card"
          data-flipped={isFlipped ? "true" : "false"}
          role="button"
          tabIndex={0}
          aria-pressed={isFlipped}
          aria-label={
            isFlipped
              ? pickText(idCardCopy.flipBackButton, locale)
              : pickText(idCardCopy.flipPromptFront, locale)
          }
          onClick={handleFlip}
          onKeyDown={(event) => {
            if (event.key === "Enter" || event.key === " ") {
              event.preventDefault();
              handleFlip();
            }
          }}
          style={{
            transform: cardTransform,
            transformStyle: "preserve-3d",
            transition: reducedMotion
              ? "none"
              : "transform 420ms cubic-bezier(0.22, 1, 0.36, 1)",
          }}
          className="relative aspect-[2/3] w-full cursor-pointer rounded-xl shadow-[0_24px_60px_rgba(0,0,0,0.65)] will-change-transform"
        >
          {/* FRONT FACE */}
          <div
            style={{ backfaceVisibility: "hidden" }}
            className="absolute inset-0 overflow-hidden rounded-xl border-2 border-[#EE7D26]/65 bg-[#111520]"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/assets/tva-id-card-aprio.svg"
              alt="TVA ID Card of Aprio Adam Triansyah"
              className="h-full w-full object-cover select-none"
              draggable={false}
            />
            {!reducedMotion && (
              <div
                aria-hidden="true"
                style={{
                  background: `radial-gradient(circle at ${tilt.gx}% ${tilt.gy}%, rgba(238,125,38,0.08), transparent 52%)`,
                }}
                className="pointer-events-none absolute inset-0"
              />
            )}
          </div>

          {/* BACK FACE */}
          <div
            style={{
              backfaceVisibility: "hidden",
              transform: "rotateY(180deg)",
            }}
            className="absolute inset-0 flex flex-col justify-between overflow-hidden rounded-xl border-2 border-[#EE7D26] bg-[#111520] p-5 text-[#F3EAD9]"
          >
            <div>
              <div className="flex items-center justify-between border-b border-[#3A2D22] pb-3">
                <AatLogo variant="ribbon" className="h-6 w-auto" />
                <span className="font-mono text-[10px] tracking-widest text-[#EE7D26] tabular-nums">
                  {profileData.serial}
                </span>
              </div>

              <p className="mt-4 font-mono text-[10px] tracking-[0.18em] text-[#B3A38E]">
                {pickText(idCardCopy.backHeader, locale)}
              </p>
              <h2 className="mt-1 font-display text-2xl tracking-wider text-[#F3EAD9]">
                {profileData.fullName}
              </h2>
              <p className="font-mono text-[11px] text-[#EE7D26]">
                {pickText(profileData.role, locale)}
              </p>

              <div className="mt-5 space-y-2.5">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  data-testid="id-card-copy-email"
                  className="flex min-h-11 w-full items-center justify-between gap-2 rounded-sm border border-[#3A2D22] bg-[#1C1611] px-3 py-2 text-left font-mono text-[11px] text-[#F3EAD9] transition-colors hover:border-[#EE7D26]"
                >
                  <span className="flex items-center gap-2 truncate">
                    <Mail
                      className="h-3.5 w-3.5 shrink-0 text-[#EE7D26]"
                      aria-hidden="true"
                    />
                    <span className="truncate">{profileData.email}</span>
                  </span>
                  {copied ? (
                    <span className="flex shrink-0 items-center gap-1 text-[#34D399]">
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      {pickText(idCardCopy.copied, locale)}
                    </span>
                  ) : (
                    <Copy
                      className="h-3.5 w-3.5 shrink-0 text-[#B3A38E]"
                      aria-hidden="true"
                    />
                  )}
                </button>

                <div className="grid grid-cols-2 gap-2.5">
                  <a
                    href={profileData.linkedinUrl}
                    target="_blank"
                    rel="noreferrer"
                    onClick={(event) => event.stopPropagation()}
                    className="flex min-h-11 items-center justify-center gap-1.5 rounded-sm border border-[#3A2D22] bg-[#1C1611] px-2 font-mono text-[11px] text-[#F3EAD9] transition-colors hover:border-[#EE7D26]"
                  >
                    <span>LinkedIn</span>
                    <ExternalLink
                      className="h-3 w-3 text-[#EE7D26]"
                      aria-hidden="true"
                    />
                  </a>
                  <a
                    href={profileData.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    onClick={(event) => event.stopPropagation()}
                    className="flex min-h-11 items-center justify-center gap-1.5 rounded-sm border border-[#3A2D22] bg-[#1C1611] px-2 font-mono text-[11px] text-[#F3EAD9] transition-colors hover:border-[#EE7D26]"
                  >
                    <span>GitHub</span>
                    <ExternalLink
                      className="h-3 w-3 text-[#EE7D26]"
                      aria-hidden="true"
                    />
                  </a>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3 border-t border-[#3A2D22] pt-3">
              <svg
                viewBox={`0 0 ${LINKEDIN_QR_SIZE} ${LINKEDIN_QR_SIZE}`}
                shapeRendering="crispEdges"
                data-testid="id-card-linkedin-qr"
                className="h-16 w-16 shrink-0 rounded-xs bg-[#FFFFFF] text-[#111520]"
                role="img"
                aria-label="QR code for LinkedIn profile"
              >
                <rect
                  width={LINKEDIN_QR_SIZE}
                  height={LINKEDIN_QR_SIZE}
                  fill="#FFFFFF"
                />
                <path fill="currentColor" d={LINKEDIN_QR_PATH} />
              </svg>
              <div className="min-w-0">
                <p className="font-mono text-[10px] font-bold tracking-wider text-[#EE7D26]">
                  {pickText(idCardCopy.qrCaption, locale)}
                </p>
                <p className="truncate font-mono text-[10px] text-[#B3A38E]">
                  {profileData.linkedinDisplay}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <button
        type="button"
        onClick={handleFlip}
        className="mt-3 inline-flex min-h-9 items-center gap-1.5 font-mono text-[11px] tracking-wider text-[#B3A38E] transition-colors hover:text-[#EE7D26]"
      >
        <RotateCw className="h-3.5 w-3.5 text-[#EE7D26]" aria-hidden="true" />
        <span>
          {isFlipped
            ? pickText(idCardCopy.flipBackButton, locale)
            : pickText(idCardCopy.flipPromptFront, locale)}
        </span>
      </button>
    </div>
  );
}
