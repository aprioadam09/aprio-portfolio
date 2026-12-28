import type { LocalizedText, SkillGroup } from "@/types/portfolio";

export const capabilitiesCopy = {
  sectionCode: "SEC-02",
  sectionTitle: {
    en: "SYSTEM CAPABILITIES & COMMIT LOG",
    id: "KAPABILITAS SISTEM & LOG COMMIT",
  },
  softSkillsTitle: {
    en: "OPERATIONAL TRAITS",
    id: "SOFT SKILLS",
  },
  languagesTitle: {
    en: "LANGUAGES",
    id: "BAHASA",
  },
  heatmapTitle: {
    en: "TEMPORAL COMMIT LOG // GITHUB",
    id: "LOG COMMIT TEMPORAL // GITHUB",
  },
  contributionsLabel: {
    en: "contributions in the last year",
    id: "kontribusi dalam setahun terakhir",
  },
  liveBadge: {
    en: "LIVE SYNC",
    id: "SINKRON LIVE",
  },
  fallbackBadge: {
    en: "CACHED SNAPSHOT",
    id: "SNAPSHOT LOKAL",
  },
  loadingHeatmap: {
    en: "Reading commit telemetry...",
    id: "Membaca telemetri commit...",
  },
  hoverHint: {
    en: "Select or hover a cell to inspect date",
    id: "Pilih atau arahkan kursor ke sel untuk detail tanggal",
  },
  less: { en: "Less", id: "Sedikit" },
  more: { en: "More", id: "Banyak" },
} as const;

export const skillGroups: SkillGroup[] = [
  {
    groupId: "ai-cv",
    label: {
      en: "AI & EDGE COMPUTER VISION",
      id: "AI & EDGE COMPUTER VISION",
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
      en: "LLM, RAG & DATA",
      id: "LLM, RAG & DATA",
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
      en: "WEB & AUTOMATION",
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
      en: "CREATIVE & MEDIA",
      id: "KREATIF & MEDIA",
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
  { en: "Analytical Thinking", id: "Berpikir Analitis" },
  { en: "Problem Solving", id: "Pemecahan Masalah" },
  { en: "Leadership", id: "Kepemimpinan" },
  { en: "Cross-Team Collaboration", id: "Kolaborasi Lintas Tim" },
  { en: "Adaptability", id: "Adaptabilitas" },
];

export const languageSkills: { name: LocalizedText; level: LocalizedText }[] = [
  {
    name: { en: "Indonesian", id: "Bahasa Indonesia" },
    level: { en: "Native", id: "Penutur Asli" },
  },
  {
    name: { en: "English", id: "Bahasa Inggris" },
    level: { en: "Intermediate", id: "Menengah" },
  },
];
