"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy, ExternalLink, FileText, Mail } from "lucide-react";
import { usePortfolioPreferences } from "@/context/PortfolioPreferencesContext";
import { useTemPad } from "@/context/TemPadContext";
import { pickText } from "@/data/i18n";
import { profileData } from "@/data/profile";
import { contactCopy } from "@/data/projects";

export function ContactSection() {
  const { locale } = usePortfolioPreferences();
  const { openTemPad } = useTemPad();
  const [copied, setCopied] = useState(false);
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current);
    };
  }, []);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(profileData.email);
      setCopied(true);
      if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current);
      copyTimerRef.current = window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="contact" className="scroll-mt-16 bg-[#14100C]">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="rounded-sm border border-[#3A2D22] bg-[#1C1611] p-6 sm:p-8">
          <div className="flex items-center gap-3 border-b border-[#3A2D22] pb-3">
            <span className="bg-[#EE7D26] px-2 py-0.5 font-mono text-xs font-bold tracking-wider text-[#14100C]">
              {contactCopy.sectionCode}
            </span>
            <h2 className="font-display text-3xl tracking-wider text-[#F3EAD9] sm:text-4xl">
              {pickText(contactCopy.sectionTitle, locale)}
            </h2>
          </div>

          <div className="mt-6 grid grid-cols-1 items-center gap-6 lg:grid-cols-[1.2fr_0.8fr]">
            <div>
              <h3 className="font-display text-3xl tracking-wide text-[#F3EAD9] sm:text-4xl">
                {pickText(contactCopy.headline, locale)}
              </h3>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#B3A38E]">
                {pickText(contactCopy.body, locale)}
              </p>

              <div className="mt-5 flex flex-wrap gap-3">
                <a
                  href={`mailto:${profileData.email}`}
                  className="inline-flex min-h-11 items-center gap-2 rounded-sm bg-[#EE7D26] px-5 font-mono text-xs font-bold tracking-wider text-[#14100C] transition-colors hover:bg-[#F3A01E]"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>{pickText(contactCopy.emailMe, locale)}</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopy}
                  data-testid="contact-copy-email"
                  className="inline-flex min-h-11 items-center gap-2 rounded-sm border border-[#3A2D22] bg-[#14100C] px-4 font-mono text-xs font-bold tracking-wider text-[#F3EAD9] transition-colors hover:border-[#EE7D26]"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 text-[#34D399]" aria-hidden="true" />
                      <span className="text-[#34D399]">
                        {pickText(contactCopy.copied, locale)}
                      </span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4 text-[#EE7D26]" aria-hidden="true" />
                      <span>{pickText(contactCopy.copyEmail, locale)}</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="space-y-2.5 rounded-sm border border-[#3A2D22] bg-[#14100C] p-4 font-mono text-xs">
              <div className="flex items-center justify-between gap-2 border-b border-[#3A2D22] pb-2">
                <span className="text-[#B3A38E]">EMAIL</span>
                <span className="truncate text-[#F3EAD9]">{profileData.email}</span>
              </div>
              <a
                href={profileData.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between gap-2 border-b border-[#3A2D22] pb-2 text-[#F3EAD9] transition-colors hover:text-[#EE7D26]"
              >
                <span className="text-[#B3A38E]">LINKEDIN</span>
                <span className="inline-flex items-center gap-1">
                  in/aprioadamtriansyah
                  <ExternalLink className="h-3 w-3 text-[#EE7D26]" aria-hidden="true" />
                </span>
              </a>
              <a
                href={profileData.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between gap-2 border-b border-[#3A2D22] pb-2 text-[#F3EAD9] transition-colors hover:text-[#EE7D26]"
              >
                <span className="text-[#B3A38E]">GITHUB</span>
                <span className="inline-flex items-center gap-1">
                  @{profileData.githubUsername}
                  <ExternalLink className="h-3 w-3 text-[#EE7D26]" aria-hidden="true" />
                </span>
              </a>
              <button
                type="button"
                onClick={() => openTemPad("dossier")}
                data-testid="contact-preview-cv"
                className="flex w-full items-center justify-between gap-2 pt-1 text-[#EE7D26] hover:text-[#F3A01E]"
              >
                <span>RESUME PDF</span>
                <span className="inline-flex items-center gap-1 font-bold">
                  <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                  {pickText(contactCopy.previewCv, locale)}
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
