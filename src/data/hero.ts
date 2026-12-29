import type { LocalizedText } from "@/types/portfolio";

export interface LokiLetterSpec {
  char: string;
  settledFontVar: string;
  settledColor: string;
  settledItalic?: boolean;
}

export const LOKI_APRIO_LETTERS: LokiLetterSpec[] = [
  { char: "A", settledFontVar: "var(--font-bungee)", settledColor: "#EE7D26" },
  {
    char: "P",
    settledFontVar: "var(--font-unifraktur)",
    settledColor: "#F3EAD9",
  },
  {
    char: "R",
    settledFontVar: "var(--font-bebas-neue)",
    settledColor: "#F3A01E",
  },
  {
    char: "I",
    settledFontVar: "var(--font-playfair)",
    settledColor: "#34D399",
    settledItalic: true,
  },
  {
    char: "O",
    settledFontVar: "var(--font-space-mono)",
    settledColor: "#F3EAD9",
  },
];

export interface LokiFontEntry {
  fontVar: string;
  scale?: number;
  italic?: boolean;
}

export const LOKI_CURATED_FONTS: LokiFontEntry[] = [
  { fontVar: "var(--font-bungee)", scale: 0.84 },
  { fontVar: "var(--font-unifraktur)", scale: 1.0 },
  { fontVar: "var(--font-unifraktur-cook)", scale: 1.0 },
  { fontVar: "var(--font-pirata)", scale: 1.04 },
  { fontVar: "var(--font-grenze)", scale: 1.0 },
  { fontVar: "var(--font-playfair)", scale: 0.96, italic: true },
  { fontVar: "var(--font-cinzel-deco)", scale: 0.84 },
  { fontVar: "var(--font-cinzel)", scale: 0.9 },
  { fontVar: "var(--font-abril)", scale: 0.94 },
  { fontVar: "var(--font-yeseva)", scale: 0.92 },
  { fontVar: "var(--font-bebas-neue)", scale: 1.08 },
  { fontVar: "var(--font-monoton)", scale: 0.76 },
  { fontVar: "var(--font-orbitron)", scale: 0.76 },
  { fontVar: "var(--font-syne)", scale: 0.78 },
  { fontVar: "var(--font-righteous)", scale: 0.9 },
  { fontVar: "var(--font-blackops)", scale: 0.88 },
  { fontVar: "var(--font-audiowide)", scale: 0.76 },
  { fontVar: "var(--font-space-mono)", scale: 0.88 },
  { fontVar: "var(--font-sigmar-one)", scale: 0.84 },
  { fontVar: "var(--font-press-start)", scale: 0.62 },
];

export const LOKI_PHOSPHOR_GREEN = "#34D399";

export const LOKI_COLOR_POOL = [
  "#EE7D26",
  "#F3EAD9",
  "#F3A01E",
  "#E5C49F",
  LOKI_PHOSPHOR_GREEN,
] as const;

export const heroCopy = {
  eyebrow: {
    en: "APRIO ADAM TRIANSYAH // CASE FILE",
    id: "APRIO ADAM TRIANSYAH // PORTFOLIO",
  },
  greetingPrefix: {
    en: "VARIANT DESIGNATION",
    id: "HALO, SAYA",
  },
  roleHeadline: {
    en: "AI & AUTOMATION ENGINEER",
    id: "AI & AUTOMATION ENGINEER",
  },
  summary: {
    en: "Artificial Intelligence and Robotics graduate building edge computer vision models, local RAG pipelines, and enterprise automation systems that run reliably in production.",
    id: "Lulusan Artificial Intelligence & Robotics yang membangun model edge computer vision, pipeline local RAG, dan sistem otomasi enterprise siap produksi.",
  },
  ctaLab: {
    en: "Launch AI Lab",
    id: "Buka AI Lab",
  },
  ctaCv: {
    en: "View CV",
    id: "Lihat CV",
  },
  scrambleHint: {
    en: "Hover or click to re-scramble",
    id: "Arahkan atau klik untuk acak font",
  },
  stats: [
    {
      value: "10+",
      unit: "PROJECTS",
      label: { en: "AI, CV & WEB SYSTEMS", id: "PROJECT AI, CV & WEB" },
    },
    {
      value: "4",
      unit: "ROLES",
      label: { en: "INDUSTRY INTERNSHIPS", id: "MAGANG INDUSTRI" },
    },
    {
      value: "1.5+",
      unit: "YRS",
      label: { en: "HANDS-ON AI & RPA", id: "TAHUN PENGALAMAN AI" },
    },
  ],
} as const;

export const idCardCopy = {
  flipPromptFront: {
    en: "Click card to inspect contact",
    id: "Klik kartu untuk lihat kontak",
  },
  flipBackButton: {
    en: "Return to Front",
    id: "Balik ke Depan",
  },
  backHeader: {
    en: "DIRECT DISPATCH // CONTACT",
    id: "KONTAK LANGSUNG",
  },
  copyEmail: {
    en: "Copy Email",
    id: "Salin Email",
  },
  copied: {
    en: "Copied",
    id: "Tersalin",
  },
  openLinkedin: {
    en: "Open LinkedIn",
    id: "Buka LinkedIn",
  },
  openGithub: {
    en: "Open GitHub",
    id: "Buka GitHub",
  },
  qrCaption: {
    en: "SCAN LINKEDIN",
    id: "SCAN LINKEDIN",
  },
} as const;

export const chronoSectionTips: Record<string, LocalizedText> = {
  dossier: {
    en: "Hey! Flip the ID card for quick links, spin the vinyl for TVA music, or click View CV.",
    id: "Halo! Balik kartu ID untuk kontak cepat, klik piringan hitam untuk musik TVA, atau buka Lihat CV.",
  },
  capabilities: {
    en: "Hover any tech track to pause, or hit Grid View for a compact 1-row scan alongside live GitHub commits.",
    id: "Hover baris tech stack untuk pause, atau klik Mode Grid biar rapi sejajar dengan grafik GitHub.",
  },
  timeline: {
    en: "Scroll glides through Education & Work on the Sacred Timeline. Click any green branch for Org & Awards!",
    id: "Scroll untuk menyusuri Pendidikan & Kerja di Sacred Timeline. Klik cabang hijau untuk Org & Prestasi!",
  },
  archives: {
    en: "Scroll sideways through 16 projects, play Pac-Man, query World Data in Terminal, or run ONNX & MediaPipe AI live.",
    id: "Scroll menyamping lewat 16 project, main Pac-Man, coba Socket CLI di Terminal, atau jalankan AI langsung di browser!",
  },
  contact: {
    en: "Ready to collaborate? Copy the email, preview the CV & certificates in TemPad, or connect on LinkedIn.",
    id: "Siap kolaborasi? Salin email, intip CV & sertifikat di TemPad, atau langsung terhubung di LinkedIn.",
  },
};

export const chronoCopy = {
  name: "CHRONO",
  roleTag: {
    en: "GUIDE // UNIT-01",
    id: "PANDUAN // UNIT-01",
  },
  minimizeLabel: {
    en: "Minimize CHRONO assistant",
    id: "Tutup balon CHRONO",
  },
  expandLabel: {
    en: "Open CHRONO assistant",
    id: "Buka balon CHRONO",
  },
  openTempad: {
    en: "Open TemPad",
    id: "Buka TemPad",
  },
  downloadCv: {
    en: "Download CV",
    id: "Download CV",
  },
} as const;
