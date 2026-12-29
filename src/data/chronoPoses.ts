export type ChronoPoseId =
  | "wave"
  | "confident"
  | "presenting"
  | "double-thumbs"
  | "celebrate"
  | "hover-float";

export interface ChronoPoseSpec {
  id: ChronoPoseId;
  src: string;
  alt: string;
  tiltDeg: number;
}

export const CHRONO_POSES: Record<ChronoPoseId, ChronoPoseSpec> = {
  wave: {
    id: "wave",
    src: "/assets/chrono/wave.webp",
    alt: "CHRONO waving hello with a thumbs up",
    tiltDeg: 0,
  },
  confident: {
    id: "confident",
    src: "/assets/chrono/confident.webp",
    alt: "CHRONO standing with arms crossed confidently",
    tiltDeg: -1.5,
  },
  presenting: {
    id: "presenting",
    src: "/assets/chrono/presenting.webp",
    alt: "CHRONO pointing upward toward the Sacred Timeline",
    tiltDeg: 1.5,
  },
  "double-thumbs": {
    id: "double-thumbs",
    src: "/assets/chrono/double-thumbs.webp",
    alt: "CHRONO giving an enthusiastic double thumbs up",
    tiltDeg: -1,
  },
  celebrate: {
    id: "celebrate",
    src: "/assets/chrono/celebrate.webp",
    alt: "CHRONO cheering with both hands raised",
    tiltDeg: 2,
  },
  "hover-float": {
    id: "hover-float",
    src: "/assets/chrono/hover-float.webp",
    alt: "CHRONO playfully floating mid-air in a time-slip",
    tiltDeg: 3,
  },
};

export const CHRONO_POSE_LIST: ChronoPoseSpec[] = Object.values(CHRONO_POSES);

export const CHRONO_SECTION_POSE: Record<string, ChronoPoseId> = {
  dossier: "wave",
  capabilities: "confident",
  timeline: "presenting",
  archives: "double-thumbs",
  contact: "celebrate",
};
