import type { LocalizedText, SkillGroup, SkillItem } from "@/types/portfolio";

export interface MarqueeTrack {
  id: string;
  code: string;
  direction: "left" | "right";
  label: LocalizedText;
  items: SkillItem[];
}

export const capabilitiesCopy = {
  sectionCode: "SEC-02",
  sectionTitle: {
    en: "TECH STACK & GITHUB ACTIVITY",
    id: "TECH STACK & AKTIVITAS GITHUB",
  },
  marqueeMode: {
    en: "GRID VIEW",
    id: "MODE GRID",
  },
  gridMode: {
    en: "RESUME MARQUEE",
    id: "JALANKAN MARQUEE",
  },
  softSkillsTitle: {
    en: "SOFT SKILLS",
    id: "SOFT SKILLS",
  },
  languagesTitle: {
    en: "LANGUAGES",
    id: "BAHASA",
  },
  heatmapTitle: {
    en: "GITHUB ACTIVITY // COMMIT LOG",
    id: "AKTIVITAS GITHUB // LOG COMMIT",
  },
  contributionsLabel: {
    en: "contributions in the last year",
    id: "kontribusi setahun terakhir",
  },
  liveBadge: {
    en: "LIVE SYNC",
    id: "LIVE SYNC",
  },
  fallbackBadge: {
    en: "CACHED SNAPSHOT",
    id: "SNAPSHOT LOKAL",
  },
  loadingHeatmap: {
    en: "Loading GitHub activity...",
    id: "Memuat aktivitas GitHub...",
  },
  hoverHint: {
    en: "Hover or tap a cell to inspect date",
    id: "Arahkan atau klik kotak untuk lihat tanggal",
  },
  less: { en: "Less", id: "Sedikit" },
  more: { en: "More", id: "Banyak" },
} as const;

export const marqueeTracks: MarqueeTrack[] = [
  {
    id: "ai-llm",
    code: "01",
    direction: "left",
    label: {
      en: "AI, EDGE CV & LLM",
      id: "AI, EDGE CV & LLM",
    },
    items: [
      { name: "Python", iconKey: "python" },
      { name: "PyTorch", iconKey: "pytorch" },
      { name: "TensorFlow", iconKey: "tensorflow" },
      { name: "ONNX", iconKey: "onnx" },
      { name: "OpenCV", iconKey: "opencv" },
      { name: "MediaPipe", iconKey: "mediapipe" },
      { name: "YOLO", iconKey: "yolo" },
      { name: "Ollama", iconKey: "ollama" },
      { name: "Qdrant", iconKey: "qdrant" },
      { name: "FastAPI", iconKey: "fastapi" },
    ],
  },
  {
    id: "data-web",
    code: "02",
    direction: "right",
    label: {
      en: "DATABASE, WEB & AUTOMATION",
      id: "DATABASE, WEB & OTOMASI",
    },
    items: [
      { name: "PostgreSQL", iconKey: "postgres" },
      { name: "Neon", iconKey: "neon" },
      { name: "Supabase", iconKey: "supabase" },
      { name: "SQLite", iconKey: "sqlite" },
      { name: "MySQL", iconKey: "mysql" },
      { name: "TypeScript", iconKey: "typescript" },
      { name: "Next.js", iconKey: "nextjs" },
      { name: "React", iconKey: "react" },
      { name: "Tailwind CSS", iconKey: "tailwind" },
      { name: "Docker", iconKey: "docker" },
      { name: "Vercel", iconKey: "vercel" },
      { name: "Cloudflare", iconKey: "cloudflare" },
      { name: "n8n", iconKey: "n8n" },
    ],
  },
  {
    id: "embedded-creative",
    code: "03",
    direction: "left",
    label: {
      en: "EMBEDDED, IOT & CREATIVE",
      id: "EMBEDDED, IOT & KREATIF",
    },
    items: [
      { name: "C / C++", iconKey: "cpp" },
      { name: "ESP32 / Arduino", iconKey: "arduino" },
      { name: "STM32 / CANopen", iconKey: "stm32" },
      { name: "MQTT", iconKey: "mqtt" },
      { name: "Node-RED", iconKey: "nodered" },
      { name: "Remotion", iconKey: "remotion" },
      { name: "Premiere Pro", iconKey: "premiere" },
      { name: "Photoshop", iconKey: "photoshop" },
      { name: "Canva", iconKey: "canva" },
    ],
  },
];

export const skillGroups: SkillGroup[] = marqueeTracks.map((track) => ({
  groupId: track.id,
  label: track.label,
  items: track.items,
}));

export const softSkills: LocalizedText[] = [
  { en: "Analytical Thinking", id: "Analytical Thinking" },
  { en: "Problem Solving", id: "Problem Solving" },
  { en: "Leadership", id: "Leadership" },
  { en: "Cross-Team Collaboration", id: "Kolaborasi Tim" },
  { en: "Adaptability", id: "Adaptif" },
];

export const languageSkills: { name: LocalizedText; level: LocalizedText }[] = [
  {
    name: { en: "Indonesian", id: "Indonesia" },
    level: { en: "Native", id: "Native" },
  },
  {
    name: { en: "English", id: "Inggris" },
    level: { en: "Intermediate", id: "Menengah" },
  },
];
