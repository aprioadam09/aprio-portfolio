export type Locale = "en" | "id";

export interface LocalizedText {
  en: string;
  id: string;
}

export type ProjectCategory =
  | "ai-cv"
  | "enterprise-web"
  | "iot-hardware"
  | "creative";

export type ProjectTier = "flagship" | "selected" | "archive";

export type ProjectDemoType =
  | "onnx-cacnet"
  | "mediapipe-sibi"
  | "rag-simulator"
  | "playable-pacman"
  | "terminal-socket"
  | "external-live"
  | "case-study-confidential"
  | "case-study";

export type ProjectSortMode = "featured" | "newest" | "alpha";

export interface ProjectGalleryItem {
  src: string;
  caption: LocalizedText;
}

export interface ProjectMetric {
  label: LocalizedText;
  value: string;
}

export interface ProjectArchiveItem {
  id: string;
  fileCode: string;
  title: LocalizedText;
  category: ProjectCategory;
  tier: ProjectTier;
  summary: LocalizedText;
  highlights: LocalizedText[];
  techStack: string[];
  demoType: ProjectDemoType;
  demoUrl: string | null;
  repoUrl: string | null;
  datasetUrl?: string | null;
  thumbnailSrc?: string;
  gallery?: ProjectGalleryItem[];
  sortDate: string;
  confidential: boolean;
  metrics?: ProjectMetric[];
}

export interface AiLabModelSpec {
  id: "cacnet-onnx" | "sibi-mediapipe";
  modelPath: string;
  sizeMb: number;
  runtime: "onnxruntime-web" | "mediapipe-tasks-vision";
  privacyNote: LocalizedText;
}

export type TimelineBranch = "work" | "education" | "awards-org";

export interface TimelineEntry {
  id: string;
  branch: TimelineBranch;
  organization: string;
  role: LocalizedText;
  period: string;
  location?: string;
  bullets: LocalizedText[];
}

export interface SkillItem {
  name: string;
  iconKey: string;
}

export interface SkillGroup {
  groupId: string;
  label: LocalizedText;
  items: SkillItem[];
}

export interface GithubContributionDay {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

export interface GithubContributionsPayload {
  username: string;
  totalContributions: number;
  weeks: { days: GithubContributionDay[] }[];
  isFallback: boolean;
  fetchedAt: string;
}

export interface ClientPreferences {
  locale: Locale;
  crtFx: boolean;
  sfxEnabled: boolean;
  chronoMinimized: boolean;
}
