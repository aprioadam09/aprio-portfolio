import type { Locale, LocalizedText } from "@/types/portfolio";

export function pickText(text: LocalizedText, locale: Locale): string {
  return text[locale];
}

export const navItems: { id: string; code: string; label: LocalizedText }[] = [
  { id: "dossier", code: "01", label: { en: "DOSSIER", id: "PROFIL" } },
  { id: "capabilities", code: "02", label: { en: "STACK", id: "TECH STACK" } },
  { id: "timeline", code: "03", label: { en: "TIMELINE", id: "TIMELINE" } },
  { id: "archives", code: "04", label: { en: "ARCHIVES", id: "PROJECT" } },
  { id: "contact", code: "05", label: { en: "CONTACT", id: "KONTAK" } },
];

export const shellCopy = {
  brandTitle: {
    en: "AAT Chronicle Terminal",
    id: "AAT Chronicle Terminal",
  },
  tempadButton: {
    en: "TEMPAD",
    id: "TEMPAD",
  },
  downloadCv: {
    en: "Download CV",
    id: "Download CV",
  },
  crtLabel: {
    en: "CRT FX",
    id: "Efek CRT",
  },
  statusOn: {
    en: "ON",
    id: "ON",
  },
  statusOff: {
    en: "OFF",
    id: "OFF",
  },
  menuOpenLabel: {
    en: "Open navigation menu",
    id: "Buka menu navigasi",
  },
  menuCloseLabel: {
    en: "Close navigation menu",
    id: "Tutup menu navigasi",
  },
  skipToContent: {
    en: "Skip to main content",
    id: "Langsung ke konten utama",
  },
  tempadPlaceholderTitle: {
    en: "TEMPAD OS // STANDBY",
    id: "TEMPAD OS // SIAGA",
  },
  tempadPlaceholderBody: {
    en: "TemPad OS modules (AI Lab, Terminal CLI, Project Explorer, CV Preview, and Audio Config) launch in Milestones M4 and M5.",
    id: "Modul TemPad OS (AI Lab, Terminal CLI, Daftar Project, Preview CV, dan Pengaturan Audio) akan aktif di Milestone M4 dan M5.",
  },
  closeConsole: {
    en: "Close Console",
    id: "Tutup",
  },
  footerQuote: {
    en: '"For all time. Always."',
    id: '"For all time. Always."',
  },
  footerDisclaimer: {
    en: "Inspired by the retro-futuristic TVA aesthetic of Marvel's Loki series. Built by Aprio Adam Triansyah.",
    id: "Terinspirasi dari estetika retro-futuristik TVA di serial Loki. Dibangun oleh Aprio Adam Triansyah.",
  },
  m1SlotStatus: {
    en: "COMING IN NEXT MILESTONE",
    id: "HADIR DI MILESTONE BERIKUTNYA",
  },
  sections: {
    dossier: {
      code: "SEC-01",
      title: { en: "VARIANT DOSSIER", id: "PROFIL SINGKAT" },
      milestone: "M2",
    },
    capabilities: {
      code: "SEC-02",
      title: { en: "TECH STACK & GITHUB ACTIVITY", id: "TECH STACK & AKTIVITAS GITHUB" },
      milestone: "M3",
    },
    timeline: {
      code: "SEC-03",
      title: { en: "SACRED TIMELINE", id: "SACRED TIMELINE" },
      milestone: "M3",
    },
    archives: {
      code: "SEC-04",
      title: { en: "TEMPAD ARCHIVE & AI LAB", id: "ARSIP PROJECT & AI LAB" },
      milestone: "M4 / M5",
    },
    contact: {
      code: "SEC-05",
      title: { en: "DISPATCH TERMINAL", id: "KONTAK" },
      milestone: "M4",
    },
  },
} as const;
