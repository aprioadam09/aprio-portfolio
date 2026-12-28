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
    settledFontVar: "var(--font-shrikhand)",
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

export const LOKI_22_FONTS: LokiFontEntry[] = [
  { fontVar: "var(--font-bungee)", scale: 0.92 },
  { fontVar: "var(--font-unifraktur)", scale: 1.08 },
  { fontVar: "var(--font-shrikhand)", scale: 0.96 },
  { fontVar: "var(--font-playfair)", scale: 1.04, italic: true },
  { fontVar: "var(--font-space-mono)", scale: 0.95 },
  { fontVar: "var(--font-bebas-neue)", scale: 1.15 },
  { fontVar: "var(--font-monoton)", scale: 0.88 },
  { fontVar: "var(--font-press-start)", scale: 0.72 },
  { fontVar: "var(--font-creepster)", scale: 1.12 },
  { fontVar: "var(--font-abril)", scale: 1.02 },
  { fontVar: "var(--font-marker)", scale: 0.95 },
  { fontVar: "var(--font-glitch)", scale: 0.94 },
  { fontVar: "var(--font-cinzel)", scale: 0.92 },
  { fontVar: "var(--font-vt323)", scale: 1.24 },
  { fontVar: "var(--font-orbitron)", scale: 0.86 },
  { fontVar: "var(--font-lobster)", scale: 1.06 },
  { fontVar: "var(--font-syne)", scale: 0.92 },
  { fontVar: "var(--font-silkscreen)", scale: 0.82 },
  { fontVar: "var(--font-elite)", scale: 0.98 },
  { fontVar: "var(--font-righteous)", scale: 0.98 },
  { fontVar: "var(--font-blackops)", scale: 0.96 },
  { fontVar: "var(--font-audiowide)", scale: 0.88 },
];

export const LOKI_COLOR_POOL = [
  "#EE7D26",
  "#F3EAD9",
  "#F3A01E",
  "#34D399",
  "#E5C49F",
] as const;

export const heroCopy = {
  eyebrow: {
    en: "CASE FILE // AI & SYSTEMS ENGINEER",
    id: "BERKAS KASUS // AI & SYSTEMS ENGINEER",
  },
  greetingPrefix: {
    en: "VARIANT DESIGNATION",
    id: "IDENTITAS VARIAN",
  },
  fullNameSuffix: {
    en: "ADAM TRIANSYAH",
    id: "ADAM TRIANSYAH",
  },
  summary: {
    en: "Artificial Intelligence and Robotics graduate building edge computer vision models, local RAG pipelines, and enterprise automation systems that run reliably in production.",
    id: "Lulusan Artificial Intelligence & Robotics yang membangun model edge computer vision, pipeline local RAG, dan sistem otomasi enterprise yang andal di produksi.",
  },
  ctaLab: {
    en: "Launch AI Lab",
    id: "Buka AI Lab",
  },
  ctaCv: {
    en: "Download CV",
    id: "Unduh CV",
  },
  scrambleHint: {
    en: "Hover or click to re-scramble",
    id: "Arahkan atau klik untuk acak ulang",
  },
  stats: [
    {
      value: "3.88",
      unit: "/ 4.00",
      label: { en: "GPA · PRASMUL", id: "IPK · PRASMUL" },
    },
    {
      value: "2ND",
      unit: "PLACE",
      label: { en: "IAIS AI BOT COMP", id: "KOMPETISI AI BOT" },
    },
    {
      value: "3",
      unit: "LIVE",
      label: { en: "BROWSER AI DEMOS", id: "DEMO AI BROWSER" },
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
    id: "Kembali ke Depan",
  },
  backHeader: {
    en: "DIRECT DISPATCH // CONTACT",
    id: "KONTAK LANGSUNG // DISPATCH",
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
    id: "PINDAI LINKEDIN",
  },
} as const;

export const chronoSectionTips: Record<string, LocalizedText> = {
  dossier: {
    en: "Welcome, Variant. Click the ID card to inspect direct contact details, or launch TemPad.",
    id: "Selamat datang, Varian. Klik kartu ID untuk melihat kontak langsung, atau buka TemPad.",
  },
  capabilities: {
    en: "Every tool badge maps to shipped production work across Edge CV, LLM pipelines, and Web.",
    id: "Setiap lencana teknologi terhubung ke proyek nyata di Edge CV, pipeline LLM, dan Web.",
  },
  timeline: {
    en: "Tracking the Sacred Timeline across Infomedia, Quipper, Formulatrix, and Prasetiya Mulya.",
    id: "Menelusuri Sacred Timeline dari Infomedia, Quipper, Formulatrix, hingga Prasetiya Mulya.",
  },
  archives: {
    en: "All AI Lab demos run 100% locally in your browser. Zero image or camera data leaves your device.",
    id: "Semua demo AI Lab berjalan 100% lokal di browser. Tidak ada data gambar atau kamera yang dikirim ke server.",
  },
  contact: {
    en: "Ready to collaborate? Copy the email or jump straight to LinkedIn from here.",
    id: "Siap berkolaborasi? Salin email atau langsung menuju LinkedIn dari sini.",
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
    id: "Sembunyikan asisten CHRONO",
  },
  expandLabel: {
    en: "Open CHRONO assistant",
    id: "Buka asisten CHRONO",
  },
  openTempad: {
    en: "Open TemPad",
    id: "Buka TemPad",
  },
  downloadCv: {
    en: "Download CV",
    id: "Unduh CV",
  },
} as const;
