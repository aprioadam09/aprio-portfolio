"use client";

import { useEffect, useRef, useState } from "react";
import {
  Award,
  Check,
  Copy,
  Download,
  ExternalLink,
  FileText,
  Mail,
  Maximize2,
  Minimize2,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import { usePortfolioPreferences } from "@/context/PortfolioPreferencesContext";
import { certificateRecords } from "@/data/certificates";
import { pickText } from "@/data/i18n";
import { profileData } from "@/data/profile";
import { contactCopy } from "@/data/projects";
import { playTempadSfx } from "@/lib/audio/tempadSynthSfx";
import { cn } from "@/lib/utils";

type DossierSubTab = "cv" | "certificates";
type FitMode = "FitH" | "FitV" | "custom";

export function DossierApp() {
  const { locale, sfxEnabled } = usePortfolioPreferences();
  const [subTab, setSubTab] = useState<DossierSubTab>("cv");
  const [copied, setCopied] = useState(false);
  const [zoom, setZoom] = useState(100);
  const [fitMode, setFitMode] = useState<FitMode>("FitH");
  const [selectedCertId, setSelectedCertId] = useState(certificateRecords[1].id);
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current);
    };
  }, []);

  const selectedCert =
    certificateRecords.find((c) => c.id === selectedCertId) ??
    certificateRecords[0];

  const handleCopy = async () => {
    playTempadSfx("confirm", sfxEnabled);
    try {
      await navigator.clipboard.writeText(profileData.email);
      setCopied(true);
      if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current);
      copyTimerRef.current = window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleZoomIn = () => {
    setFitMode("custom");
    setZoom((z) => Math.min(180, z + 15));
  };

  const handleZoomOut = () => {
    setFitMode("custom");
    setZoom((z) => Math.max(60, z - 15));
  };

  const handleFitWidth = () => {
    setFitMode("FitH");
    setZoom(100);
  };

  const handleFitHeight = () => {
    setFitMode("FitV");
    setZoom(85);
  };

  const pdfSrc =
    fitMode === "custom"
      ? `${profileData.cvPath}#toolbar=0&zoom=${zoom}`
      : `${profileData.cvPath}#toolbar=0&view=${fitMode}`;

  return (
    <div
      data-testid="tempad-app-dossier"
      className="flex h-full flex-col gap-3"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-sm border border-[#3A2D22] bg-[#14100C] px-4 py-2.5">
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            data-testid="dossier-tab-cv"
            onClick={() => setSubTab("cv")}
            className={cn(
              "inline-flex min-h-8 items-center gap-1.5 rounded-xs border px-3 font-mono text-[11px] font-bold tracking-wider transition-colors",
              subTab === "cv"
                ? "border-[#EE7D26] bg-[#EE7D26] text-[#14100C]"
                : "border-[#3A2D22] bg-[#1C1611] text-[#B3A38E] hover:border-[#EE7D26] hover:text-[#F3EAD9]",
            )}
          >
            <FileText className="h-3.5 w-3.5" aria-hidden="true" />
            <span>CV PREVIEW</span>
          </button>

          <button
            type="button"
            data-testid="dossier-tab-certs"
            onClick={() => setSubTab("certificates")}
            className={cn(
              "inline-flex min-h-8 items-center gap-1.5 rounded-xs border px-3 font-mono text-[11px] font-bold tracking-wider transition-colors",
              subTab === "certificates"
                ? "border-[#EE7D26] bg-[#EE7D26] text-[#14100C]"
                : "border-[#3A2D22] bg-[#1C1611] text-[#B3A38E] hover:border-[#EE7D26] hover:text-[#F3EAD9]",
            )}
          >
            <Award className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{`CERTIFICATES (${certificateRecords.length})`}</span>
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex min-h-8 items-center gap-1.5 rounded-xs border border-[#3A2D22] bg-[#1C1611] px-2.5 font-mono text-[10px] text-[#F3EAD9] hover:border-[#EE7D26]"
          >
            <Mail className="h-3 w-3 text-[#EE7D26]" aria-hidden="true" />
            <span>{copied ? pickText(contactCopy.copied, locale) : "Email"}</span>
            {copied ? (
              <Check className="h-3 w-3 text-[#34D399]" aria-hidden="true" />
            ) : (
              <Copy className="h-3 w-3 text-[#B3A38E]" aria-hidden="true" />
            )}
          </button>

          <a
            href={profileData.cvPath}
            download={profileData.cvFilename}
            data-testid="tempad-cv-download"
            className="inline-flex min-h-8 items-center gap-1.5 rounded-xs bg-[#EE7D26] px-3 font-mono text-[10px] font-bold tracking-wider text-[#14100C] hover:bg-[#F3A01E]"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{pickText(contactCopy.downloadCv, locale)}</span>
          </a>
        </div>
      </div>

      {subTab === "cv" ? (
        <div className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-sm border border-[#3A2D22] bg-[#14100C]">
          {/* CV Zoom & Fit Controller Bar */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#3A2D22] bg-[#1C1611] px-3 py-1.5 font-mono text-[10px]">
            <span className="truncate text-[#F3A01E]">{profileData.cvFilename}</span>

            <div className="flex flex-wrap items-center gap-1">
              <button
                type="button"
                onClick={handleZoomOut}
                data-testid="cv-zoom-out"
                aria-label="Zoom out CV"
                className="inline-flex h-7 w-7 items-center justify-center rounded-xs border border-[#3A2D22] bg-[#14100C] text-[#F3EAD9] hover:border-[#EE7D26]"
              >
                <ZoomOut className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
              <span
                data-testid="cv-zoom-level"
                className="w-10 text-center tabular-nums text-[#F3EAD9]"
              >
                {`${zoom}%`}
              </span>
              <button
                type="button"
                onClick={handleZoomIn}
                data-testid="cv-zoom-in"
                aria-label="Zoom in CV"
                className="inline-flex h-7 w-7 items-center justify-center rounded-xs border border-[#3A2D22] bg-[#14100C] text-[#F3EAD9] hover:border-[#EE7D26]"
              >
                <ZoomIn className="h-3.5 w-3.5" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={handleFitWidth}
                data-testid="cv-fit-width"
                className={cn(
                  "inline-flex h-7 items-center gap-1 rounded-xs border px-2 transition-colors",
                  fitMode === "FitH"
                    ? "border-[#EE7D26] bg-[#EE7D26]/20 text-[#EE7D26]"
                    : "border-[#3A2D22] bg-[#14100C] text-[#B3A38E] hover:border-[#EE7D26]",
                )}
              >
                <Maximize2 className="h-3 w-3" aria-hidden="true" />
                <span>FIT W</span>
              </button>

              <button
                type="button"
                onClick={handleFitHeight}
                data-testid="cv-fit-height"
                className={cn(
                  "inline-flex h-7 items-center gap-1 rounded-xs border px-2 transition-colors",
                  fitMode === "FitV"
                    ? "border-[#EE7D26] bg-[#EE7D26]/20 text-[#EE7D26]"
                    : "border-[#3A2D22] bg-[#14100C] text-[#B3A38E] hover:border-[#EE7D26]",
                )}
              >
                <Minimize2 className="h-3 w-3" aria-hidden="true" />
                <span>FIT H</span>
              </button>

              <a
                href={profileData.cvPath}
                target="_blank"
                rel="noreferrer"
                aria-label="Open CV in new tab"
                className="inline-flex h-7 items-center gap-1 rounded-xs border border-[#3A2D22] bg-[#14100C] px-2 text-[#B3A38E] hover:border-[#EE7D26] hover:text-[#F3EAD9]"
              >
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="min-h-0 flex-1 overflow-auto bg-[#1C1611]">
            <iframe
              key={`${fitMode}-${zoom}`}
              title="CV Aprio Adam Triansyah Preview"
              data-testid="tempad-cv-iframe"
              src={pdfSrc}
              style={
                fitMode === "custom"
                  ? {
                      width: `${Math.max(100, zoom)}%`,
                      height: `${Math.max(100, zoom)}%`,
                    }
                  : undefined
              }
              className="h-full min-h-[380px] w-full bg-[#1C1611]"
            />
          </div>
        </div>
      ) : (
        <div
          data-testid="dossier-certificates-panel"
          className="grid min-h-0 flex-1 grid-cols-1 gap-3 md:grid-cols-[0.95fr_1.05fr]"
        >
          <div className="space-y-1.5 overflow-y-auto pr-1">
            {certificateRecords.map((cert) => {
              const active = cert.id === selectedCert.id;
              return (
                <button
                  key={cert.id}
                  type="button"
                  onClick={() => setSelectedCertId(cert.id)}
                  data-testid={`cert-item-${cert.id}`}
                  className={cn(
                    "w-full rounded-sm border p-3 text-left transition-colors",
                    active
                      ? "border-[#EE7D26] bg-[#261E17]"
                      : "border-[#3A2D22] bg-[#14100C] hover:border-[#EE7D26]/60",
                  )}
                >
                  <div className="flex items-center justify-between gap-2 font-mono text-[10px]">
                    <span className="text-[#EE7D26]">{cert.issuer}</span>
                    <span className="text-[#B3A38E]">{cert.date}</span>
                  </div>
                  <p className="mt-1 font-display text-lg tracking-wide text-[#F3EAD9]">
                    {cert.title}
                  </p>
                  <p className="mt-1 text-[11px] leading-snug text-[#B3A38E]">
                    {pickText(cert.summary, locale)}
                  </p>
                </button>
              );
            })}
          </div>

          <div className="flex min-h-[320px] flex-col overflow-hidden rounded-sm border border-[#3A2D22] bg-[#14100C]">
            <div className="flex items-center justify-between border-b border-[#3A2D22] px-3 py-2 font-mono text-[10px]">
              <span className="truncate text-[#F3A01E]">{selectedCert.title}</span>
              {selectedCert.filePath && (
                <a
                  href={selectedCert.filePath}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-[#B3A38E] hover:text-[#EE7D26]"
                >
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  <span>OPEN</span>
                </a>
              )}
            </div>

            {selectedCert.filePath && selectedCert.fileType === "image" ? (
              <div className="flex flex-1 items-center justify-center overflow-auto p-3">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={selectedCert.filePath}
                  alt={selectedCert.title}
                  className="max-h-full max-w-full rounded-xs object-contain"
                />
              </div>
            ) : selectedCert.filePath && selectedCert.fileType === "pdf" ? (
              <iframe
                title={selectedCert.title}
                src={`${selectedCert.filePath}#toolbar=0&view=FitH`}
                className="h-full min-h-[300px] w-full flex-1 bg-[#1C1611]"
              />
            ) : (
              <div className="flex flex-1 flex-col items-center justify-center p-6 text-center">
                <Award className="h-10 w-10 text-[#EE7D26]" aria-hidden="true" />
                <p className="mt-3 font-display text-2xl text-[#F3EAD9]">
                  {selectedCert.title}
                </p>
                <p className="mt-1 font-mono text-xs text-[#F3A01E]">
                  {`${selectedCert.issuer} · ${selectedCert.date}`}
                </p>
                <p className="mt-3 max-w-sm text-xs leading-relaxed text-[#B3A38E]">
                  {pickText(selectedCert.summary, locale)}
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
