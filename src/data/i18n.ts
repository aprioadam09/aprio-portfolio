import type { Locale, LocalizedText } from "@/types/portfolio";

export function pickText(text: LocalizedText, locale: Locale): string {
  return text[locale];
}

export const navItems: { id: string; code: string; label: LocalizedText }[] = [
  { id: "dossier", code: "01", label: { en: "DOSSIER", id: "DOSSIER" } },
  { id: "capabilities", code: "02", label: { en: "STACK", id: "KEAHLIAN" } },
  { id: "timeline", code: "03", label: { en: "TIMELINE", id: "LINIMASA" } },
  { id: "archives", code: "04", label: { en: "ARCHIVES", id: "ARSIP" } },
  { id: "contact", code: "05", label: { en: "CONTACT", id: "KONTAK" } },
];

export const shellCopy = {
  brandTitle: {
    en: "AAT CHRONICLE TERMINAL",
    id: "TERMINAL KRONIK AAT",
  },
  tempadButton: {
    en: "TEMPAD",
    id: "TEMPAD",
  },
  downloadCv: {
    en: "Download CV",
    id: "Unduh CV",
  },
  crtLabel: {
    en: "CRT FX",
    id: "EFEK CRT",
  },
  statusOn: {
    en: "ON",
    id: "AKTIF",
  },
  statusOff: {
    en: "OFF",
    id: "MATI",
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
    en: "TEMPAD OS CONSOLE // STANDBY",
    id: "KONSOL TEMPAD OS // SIAGA",
  },
  tempadPlaceholderBody: {
    en: "TemPad OS core modules (AI Lab, Terminal CLI, Archive Explorer, Dossier, and System Audio) activate in Milestones M4 and M5.",
    id: "Modul inti TemPad OS (AI Lab, Terminal CLI, Penjelajah Arsip, Dossier, dan Audio Sistem) akan aktif pada Milestone M4 dan M5.",
  },
  closeConsole: {
    en: "Close Console",
    id: "Tutup Konsol",
  },
  footerDisclaimer: {
    en: "Retro-futuristic terminal UI inspired by 1960s analog systems. Original portfolio by Aprio Adam Triansyah.",
    id: "Antarmuka terminal retro-futuristik terinspirasi sistem analog 1960-an. Portfolio orisinal karya Aprio Adam Triansyah.",
  },
  m1SlotStatus: {
    en: "MODULE READY FOR NEXT MILESTONE",
    id: "MODUL SIAP UNTUK MILESTONE BERIKUTNYA",
  },
  sections: {
    dossier: {
      code: "SEC-01",
      title: { en: "VARIANT DOSSIER", id: "DOSSIER VARIAN" },
      milestone: "M2",
    },
    capabilities: {
      code: "SEC-02",
      title: { en: "SYSTEM CAPABILITIES & COMMIT LOG", id: "KAPABILITAS SISTEM & LOG COMMIT" },
      milestone: "M3",
    },
    timeline: {
      code: "SEC-03",
      title: { en: "SACRED TIMELINE", id: "SACRED TIMELINE" },
      milestone: "M3",
    },
    archives: {
      code: "SEC-04",
      title: { en: "TEMPAD ARCHIVE & AI LAB", id: "ARSIP TEMPAD & AI LAB" },
      milestone: "M4 / M5",
    },
    contact: {
      code: "SEC-05",
      title: { en: "DISPATCH TERMINAL", id: "TERMINAL KONTAK" },
      milestone: "M4",
    },
  },
} as const;
