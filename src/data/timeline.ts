import type { LocalizedText, TimelineBranch, TimelineEntry } from "@/types/portfolio";

export interface TimelineNodeCoord extends TimelineEntry {
  shortLabel: string;
  yearTag: string;
  x: number;
  y: number;
  anchorX: number;
}

export const timelineCopy = {
  sectionCode: "SEC-03",
  sectionTitle: {
    en: "SACRED TIMELINE",
    id: "SACRED TIMELINE",
  },
  filters: [
    { id: "all", label: { en: "ALL", id: "SEMUA" } },
    { id: "work", label: { en: "WORK", id: "KERJA" } },
    { id: "education", label: { en: "EDUCATION", id: "PENDIDIKAN" } },
    { id: "awards-org", label: { en: "AWARDS & ORG", id: "PRESTASI & ORG" } },
  ] as { id: "all" | TimelineBranch; label: LocalizedText }[],
  branchBadges: {
    work: { en: "WORK", id: "KERJA" },
    education: { en: "EDUCATION", id: "PENDIDIKAN" },
    "awards-org": { en: "AWARDS & ORG", id: "PRESTASI & ORG" },
  } as Record<TimelineBranch, LocalizedText>,
  prevLabel: { en: "Previous", id: "Sebelumnya" },
  nextLabel: { en: "Next", id: "Berikutnya" },
  redlineLabel: { en: "REDLINE THRESHOLD", id: "BATAS REDLINE" },
} as const;

// Ordered chronologically left-to-right (2019 -> 2026) for the Loki CRT Sacred Timeline monitor
// Center Sacred Timeline spine flows along y=110; Work branches UP (y=46..66), Education sits ON spine (y=110), Awards/Org branch DOWN (y=156..170)
export const timelineEntries: TimelineNodeCoord[] = [
  {
    id: "smanss-edu",
    branch: "education",
    shortLabel: "SMANSS",
    yearTag: "2019",
    x: 85,
    y: 112,
    anchorX: 85,
    organization: "SMAN Sumatera Selatan",
    role: {
      en: "High School Diploma, Science Major",
      id: "SMA Jurusan IPA",
    },
    period: "Jul 2019 - Jun 2022",
    location: "Palembang",
    bullets: [
      {
        en: "Full Scholarship Awardee funded by the South Sumatra Provincial Government.",
        id: "Penerima beasiswa penuh dari Pemerintah Provinsi Sumatera Selatan.",
      },
    ],
  },
  {
    id: "prasmul-edu",
    branch: "education",
    shortLabel: "PRASMUL",
    yearTag: "2022",
    x: 215,
    y: 108,
    anchorX: 215,
    organization: "Universitas Prasetiya Mulya",
    role: {
      en: "B.Eng. Artificial Intelligence & Robotics",
      id: "S1 Artificial Intelligence & Robotics",
    },
    period: "Aug 2022 - May 2026",
    location: "Tangerang",
    bullets: [
      {
        en: "Graduated with 3.88 / 4.00 GPA (146 credits) as a Beasiswa Bakti Indonesia Full Scholarship Awardee.",
        id: "Lulus dengan IPK 3.88 / 4.00 (146 SKS) sebagai penerima beasiswa penuh Beasiswa Bakti Indonesia.",
      },
      {
        en: "Thesis: Lightweight CNN Composition-Aware Image Cropping (CACNet) deployed on Android and Raspberry Pi.",
        id: "Skripsi: Model Lightweight CNN untuk Image Cropping Berbasis Komposisi (CACNet) di perangkat Android dan Raspberry Pi.",
      },
    ],
  },
  {
    id: "educourse-intern",
    branch: "work",
    shortLabel: "EDUCOURSE",
    yearTag: "2023",
    x: 335,
    y: 56,
    anchorX: 270,
    organization: "PT Maleo Edukasi (Educourse.id)",
    role: {
      en: "Video Editor (Intern)",
      id: "Video Editor (Magang)",
    },
    period: "Jan 2023 - Feb 2023",
    location: "Tangerang",
    bullets: [
      {
        en: "Edited 129+ educational videos across 63 modules in one month with consistent visual and audio quality.",
        id: "Mengedit 129+ video edukasi untuk 63 modul dalam sebulan dengan standar visual dan audio yang rapi.",
      },
    ],
  },
  {
    id: "siso-org",
    branch: "awards-org",
    shortLabel: "SISO / PERSP",
    yearTag: "2023-24",
    x: 455,
    y: 164,
    anchorX: 380,
    organization: "SISO Universitas Prasetiya Mulya",
    role: {
      en: "Documentation Coordinator & Perspective 2024 Creative Advisor",
      id: "Koordinator Dokumentasi & Creative Advisor Perspective 2024",
    },
    period: "Sep 2023 - Aug 2024",
    location: "Tangerang",
    bullets: [
      {
        en: "Led documentation production for 6+ major academic events and guided cross-department creative branding for Perspective 2024.",
        id: "Memimpin produksi dokumentasi untuk 6+ acara kampus dan mengarahkan konsistensi visual lintas divisi di Perspective 2024.",
      },
    ],
  },
  {
    id: "iais-award",
    branch: "awards-org",
    shortLabel: "2ND AI BOT",
    yearTag: "2024",
    x: 585,
    y: 162,
    anchorX: 505,
    organization: "IAIS & Sari Teknologi AI-Driven Bot Competition",
    role: {
      en: "2nd Place Winner",
      id: "Juara 2 Nasional",
    },
    period: "Oct 2024",
    location: "Jakarta",
    bullets: [
      {
        en: "Won 2nd place among 6 institutions by deploying a facial attribute recognition model (81.8% gender accuracy, 55k+ images) on a mall-roaming robot.",
        id: "Juara 2 dari 6 institusi dengan men-deploy model klasifikasi atribut wajah (akurasi gender 81.8%, 55rb+ gambar) di robot mall-roaming.",
      },
    ],
  },
  {
    id: "formulatrix-intern",
    branch: "work",
    shortLabel: "FORMULATRIX",
    yearTag: "2025",
    x: 685,
    y: 52,
    anchorX: 605,
    organization: "PT Formulatrix Indonesia (Bandung Innovation Lab)",
    role: {
      en: "Research Engineer (Intern)",
      id: "Research Engineer (Magang)",
    },
    period: "Jul 2025 - Dec 2025",
    location: "Bandung",
    bullets: [
      {
        en: "Built CANopen implementations on Raspberry Pi and bare-metal MCUs (LPC1769, STM32F407), migrating from Python PoC to non-HAL C.",
        id: "Mengembangkan protokol CANopen di Raspberry Pi dan mikrokontroler bare-metal (LPC1769, STM32F407) dari PoC Python ke C non-HAL.",
      },
      {
        en: "Engineered a CANopen CiA-402 stepper drive (TMC5160 + PK225PA) with SDO/PDO, homing, and real-time motion control.",
        id: "Merancang kontroler motor stepper CANopen CiA-402 (TMC5160 + PK225PA) lengkap dengan SDO/PDO, homing, dan kontrol gerak real-time.",
      },
    ],
  },
  {
    id: "quipper-intern",
    branch: "work",
    shortLabel: "QUIPPER",
    yearTag: "2026",
    x: 805,
    y: 64,
    anchorX: 730,
    organization: "PT Quipper Edukasi Indonesia",
    role: {
      en: "AI Intern, Content Division",
      id: "AI Intern, Divisi Konten",
    },
    period: "Feb 2026 - May 2026",
    location: "Jakarta",
    bullets: [
      {
        en: "Refined AI prompt workflows for Kurnas textbooks, quizzes, and summaries with strict academic QA standards.",
        id: "Menyusun dan mengoptimalkan workflow prompt AI untuk produksi buku, kuis, dan ringkasan Kurnas agar konsisten secara akademik.",
      },
      {
        en: "Created SOPs and validation checks for Claude Skill-based question variant generation.",
        id: "Membuat SOP dan alur validasi otomatis untuk pembuatan variasi soal berbasis Claude Skill.",
      },
    ],
  },
  {
    id: "infomedia-intern",
    branch: "work",
    shortLabel: "INFOMEDIA",
    yearTag: "NOW",
    x: 925,
    y: 48,
    anchorX: 845,
    organization: "PT Infomedia Nusantara (Telkom Group)",
    role: {
      en: "Junior AI & RPA Engineer (Intern)",
      id: "Junior AI & RPA Engineer (Magang)",
    },
    period: "Aug 2026 - Present",
    location: "Operation Performance & Assurance (OPC)",
    bullets: [
      {
        en: "Built an enterprise AI payroll validation and profitability platform using Next.js, FastAPI, a 2-gate + Gemini LLM engine, and PostgreSQL.",
        id: "Membangun platform otomasi validasi payroll dan profitabilitas enterprise dengan Next.js, FastAPI, engine 2-gate + Gemini LLM, dan PostgreSQL.",
      },
      {
        en: "Shipped the Siaga NARU operational dashboard with Apache ECharts, automated Google Sheets pipelines, AI summaries, and UiPath RPA hooks.",
        id: "Merilis dashboard operasional Siaga NARU berbasis Apache ECharts, pipeline Google Sheets otomatis, ringkasan AI, dan integrasi RPA UiPath.",
      },
    ],
  },
];
