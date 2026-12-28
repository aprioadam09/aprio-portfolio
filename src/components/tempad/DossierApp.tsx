"use client";

import { useState } from "react";
import {
  Check,
  Copy,
  Download,
  ExternalLink,
  FileText,
  Mail,
} from "lucide-react";
import { usePortfolioPreferences } from "@/context/PortfolioPreferencesContext";
import { pickText } from "@/data/i18n";
import { profileData } from "@/data/profile";
import { contactCopy } from "@/data/projects";
import { playTempadSfx } from "@/lib/audio/tempadSynthSfx";

export function DossierApp() {
  const { locale, sfxEnabled } = usePortfolioPreferences();
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    playTempadSfx("confirm", sfxEnabled);
    try {
      await navigator.clipboard.writeText(profileData.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      data-testid="tempad-app-dossier"
      className="flex h-full flex-col gap-3"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-sm border border-[#3A2D22] bg-[#14100C] px-4 py-3">
        <div>
          <p className="font-mono text-[10px] tracking-widest text-[#EE7D26]">
            {`SERIAL // ${profileData.serial}`}
          </p>
          <h3 className="font-display text-2xl tracking-wide text-[#F3EAD9]">
            {profileData.fullName}
          </h3>
          <p className="font-mono text-[11px] text-[#B3A38E]">
            {pickText(profileData.role, locale)} · {profileData.location}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex min-h-9 items-center gap-1.5 rounded-sm border border-[#3A2D22] bg-[#1C1611] px-3 font-mono text-[11px] text-[#F3EAD9] hover:border-[#EE7D26]"
          >
            <Mail className="h-3.5 w-3.5 text-[#EE7D26]" aria-hidden="true" />
            <span>{copied ? pickText(contactCopy.copied, locale) : "Email"}</span>
            {copied ? (
              <Check className="h-3 w-3 text-[#34D399]" aria-hidden="true" />
            ) : (
              <Copy className="h-3 w-3 text-[#B3A38E]" aria-hidden="true" />
            )}
          </button>

          <a
            href={profileData.cvPath}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-9 items-center gap-1.5 rounded-sm border border-[#3A2D22] bg-[#1C1611] px-3 font-mono text-[11px] text-[#F3EAD9] hover:border-[#EE7D26]"
          >
            <ExternalLink className="h-3.5 w-3.5 text-[#EE7D26]" aria-hidden="true" />
            <span>{locale === "id" ? "Buka Tab Baru" : "Open Tab"}</span>
          </a>

          <a
            href={profileData.cvPath}
            download={profileData.cvFilename}
            data-testid="tempad-cv-download"
            className="inline-flex min-h-9 items-center gap-1.5 rounded-sm bg-[#EE7D26] px-3.5 font-mono text-[11px] font-bold tracking-wider text-[#14100C] hover:bg-[#F3A01E]"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{pickText(contactCopy.downloadCv, locale)}</span>
          </a>
        </div>
      </div>

      <div className="flex min-h-[360px] flex-1 flex-col overflow-hidden rounded-sm border border-[#3A2D22] bg-[#14100C]">
        <div className="flex items-center justify-between border-b border-[#3A2D22] px-3 py-1.5 font-mono text-[10px] text-[#B3A38E]">
          <span className="inline-flex items-center gap-1.5 text-[#F3A01E]">
            <FileText className="h-3 w-3" aria-hidden="true" />
            <span>{profileData.cvFilename}</span>
          </span>
          <span>PDF PREVIEW // READY</span>
        </div>
        <iframe
          title="CV Aprio Adam Triansyah Preview"
          data-testid="tempad-cv-iframe"
          src={`${profileData.cvPath}#view=FitH&toolbar=0`}
          className="h-full min-h-[340px] w-full flex-1 bg-[#1C1611]"
        />
      </div>
    </div>
  );
}
