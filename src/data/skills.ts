import type { LocalizedText, SkillGroup } from "@/types/portfolio";

export const capabilitiesCopy = {
  sectionCode: "SEC-02",
  sectionTitle: {
    en: "TECH STACK & GITHUB ACTIVITY",
    id: "TECH STACK & AKTIVITAS GITHUB",
  },
  allTab: {
    en: "ALL",
    id: "SEMUA",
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

export const skillGroups: SkillGroup[] = [
  {
    groupId: "ai-cv",
    label: {
      en: "AI & EDGE CV",
      id: "AI & EDGE CV",
    },
    items: [
      { name: "Python", iconKey: "python" },
      { name: "PyTorch", iconKey: "pytorch" },
      { name: "TensorFlow / TFLite", iconKey: "tensorflow" },
      { name: "ONNX", iconKey: "onnx" },
      { name: "OpenCV", iconKey: "opencv" },
      { name: "MediaPipe", iconKey: "mediapipe" },
      { name: "YOLO", iconKey: "yolo" },
    ],
  },
  {
    groupId: "llm-data",
    label: {
      en: "LLM & DATA",
      id: "LLM & DATA",
    },
    items: [
      { name: "Ollama", iconKey: "ollama" },
      { name: "Qdrant", iconKey: "qdrant" },
      { name: "FastAPI", iconKey: "fastapi" },
      { name: "PostgreSQL / Neon", iconKey: "postgres" },
      { name: "SQLite", iconKey: "sqlite" },
      { name: "MySQL", iconKey: "mysql" },
    ],
  },
  {
    groupId: "web-auto",
    label: {
      en: "WEB & AUTO",
      id: "WEB & OTOMASI",
    },
    items: [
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
    groupId: "embedded-iot",
    label: {
      en: "EMBEDDED & IOT",
      id: "EMBEDDED & IOT",
    },
    items: [
      { name: "C / C++", iconKey: "cpp" },
      { name: "ESP32 / Arduino", iconKey: "arduino" },
      { name: "STM32 / CANopen", iconKey: "stm32" },
      { name: "MQTT", iconKey: "mqtt" },
      { name: "Node-RED", iconKey: "nodered" },
    ],
  },
  {
    groupId: "creative",
    label: {
      en: "CREATIVE",
      id: "KREATIF",
    },
    items: [
      { name: "Remotion", iconKey: "remotion" },
      { name: "Premiere Pro", iconKey: "premiere" },
      { name: "Photoshop", iconKey: "photoshop" },
      { name: "Canva", iconKey: "canva" },
    ],
  },
];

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
