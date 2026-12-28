"use client";

import { useState } from "react";
import { Check, Copy, Download, ExternalLink, Mail } from "lucide-react";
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
    <div data-testid="tempad-app-dossier" className="space-y-4">
      <div className="rounded-sm border border-[#3A2D22] bg-[#14100C] p-4">
        <p className="font-mono text-[10px] tracking-widest text-[#EE7D26]">
          SERIAL // {profileData.serial}
        </p>
        <h3 className="mt-1 font-display text-3xl tracking-wide text-[#F3EAD9]">
          {profileData.fullName}
        </h3>
        <p className="font-mono text-xs text-[#F3A01E]">
          {pickText(profileData.role, locale)} · {profileData.location}
        </p>
        <p className="mt-3 text-xs leading-relaxed text-[#B3A38E]">
          {locale === "id"
            ? "Lulusan S1 Artificial Intelligence & Robotics Universitas Prasetiya Mulya (IPK 3.88/4.00). Berpengalaman di Edge Computer Vision, Local RAG, dan otomasi enterprise di Infomedia, Quipper, dan Formulatrix."
            : "B.Eng. Artificial Intelligence & Robotics graduate from Universitas Prasetiya Mulya (GPA 3.88/4.00). Experienced across Edge Computer Vision, Local RAG, and enterprise automation at Infomedia, Quipper, and Formulatrix."}
        </p>
      </div>

      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
        <button
          type="button"
          onClick={handleCopy}
          className="flex min-h-11 items-center justify-between gap-2 rounded-sm border border-[#3A2D22] bg-[#14100C] px-3.5 font-mono text-xs text-[#F3EAD9] hover:border-[#EE7D26]"
        >
          <span className="flex items-center gap-2 truncate">
            <Mail className="h-3.5 w-3.5 text-[#EE7D26]" aria-hidden="true" />
            <span className="truncate">{profileData.email}</span>
          </span>
          {copied ? (
            <Check className="h-3.5 w-3.5 text-[#34D399]" aria-hidden="true" />
          ) : (
            <Copy className="h-3.5 w-3.5 text-[#B3A38E]" aria-hidden="true" />
          )}
        </button>

        <a
          href={profileData.cvPath}
          download={profileData.cvFilename}
          className="flex min-h-11 items-center justify-center gap-2 rounded-sm bg-[#EE7D26] px-4 font-mono text-xs font-bold tracking-wider text-[#14100C] hover:bg-[#F3A01E]"
        >
          <Download className="h-4 w-4" aria-hidden="true" />
          <span>{pickText(contactCopy.downloadCv, locale)}</span>
        </a>

        <a
          href={profileData.linkedinUrl}
          target="_blank"
          rel="noreferrer"
          className="flex min-h-10 items-center justify-between rounded-sm border border-[#3A2D22] bg-[#14100C] px-3.5 font-mono text-xs text-[#F3EAD9] hover:border-[#EE7D26]"
        >
          <span>LinkedIn</span>
          <ExternalLink className="h-3.5 w-3.5 text-[#EE7D26]" aria-hidden="true" />
        </a>

        <a
          href={profileData.githubUrl}
          target="_blank"
          rel="noreferrer"
          className="flex min-h-10 items-center justify-between rounded-sm border border-[#3A2D22] bg-[#14100C] px-3.5 font-mono text-xs text-[#F3EAD9] hover:border-[#EE7D26]"
        >
          <span>GitHub (@{profileData.githubUsername})</span>
          <ExternalLink className="h-3.5 w-3.5 text-[#EE7D26]" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
