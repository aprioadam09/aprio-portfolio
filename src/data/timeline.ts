import type { LocalizedText, TimelineBranch, TimelineEntry } from "@/types/portfolio";

export const timelineCopy = {
  sectionCode: "SEC-03",
  sectionTitle: {
    en: "SACRED TIMELINE",
    id: "SACRED TIMELINE",
  },
  filters: [
    { id: "all", label: { en: "ALL BRANCHES", id: "SEMUA CABANG" } },
    { id: "work", label: { en: "WORK", id: "PENGALAMAN KERJA" } },
    { id: "education", label: { en: "EDUCATION", id: "PENDIDIKAN" } },
    { id: "awards-org", label: { en: "AWARDS & ORG", id: "PRESTASI & ORG" } },
  ] as { id: "all" | TimelineBranch; label: LocalizedText }[],
  branchBadges: {
    work: { en: "WORK", id: "KERJA" },
    education: { en: "EDUCATION", id: "PENDIDIKAN" },
    "awards-org": { en: "AWARDS & ORG", id: "PRESTASI & ORG" },
  } as Record<TimelineBranch, LocalizedText>,
} as const;

export const timelineEntries: TimelineEntry[] = [
  {
    id: "infomedia-intern",
    branch: "work",
    organization: "PT Infomedia Nusantara (Telkom Group)",
    role: {
      en: "Junior AI & RPA Engineer (Intern)",
      id: "Junior AI & RPA Engineer (Magang)",
    },
    period: "Aug 2026 - Present",
    location: "Operation Performance & Assurance (OPC)",
    bullets: [
      {
        en: "Built an enterprise AI payroll validation and profitability platform using Next.js, FastAPI, a 2-gate deterministic + Gemini LLM engine, and PostgreSQL.",
        id: "Membangun platform otomasi validasi payroll & profitabilitas enterprise menggunakan Next.js, FastAPI, engine 2-gate deterministik + Gemini LLM, dan PostgreSQL.",
      },
      {
        en: "Shipped the Siaga NARU operational performance dashboard with Apache ECharts, automated Google Sheets pipelines, AI executive summaries, and UiPath RPA hooks.",
        id: "Merilis dashboard performa operasional Siaga NARU berbasis Apache ECharts, pipeline Google Sheets otomatis, ringkasan eksekutif AI, dan dukungan RPA UiPath.",
      },
    ],
  },
  {
    id: "quipper-intern",
    branch: "work",
    organization: "PT Quipper Edukasi Indonesia",
    role: {
      en: "AI Intern, Content Division",
      id: "AI Intern, Divisi Konten",
    },
    period: "Feb 2026 - May 2026",
    location: "Jakarta, Indonesia",
    bullets: [
      {
        en: "Audited and refined AI-assisted prompt workflows for Kurnas learning materials, focusing on reusable structures and academic quality assurance.",
        id: "Mengaudit dan menyempurnakan alur prompt AI untuk produksi materi Kurnas dengan fokus pada struktur reusable dan jaminan mutu akademik.",
      },
      {
        en: "Authored SOPs and validation workflows for Claude Skill-based question variant generation covering error checks and output verification.",
        id: "Menyusun SOP dan alur validasi pembuatan variasi soal berbasis Claude Skill mencakup pengecekan error dan verifikasi keluaran.",
      },
    ],
  },
  {
    id: "formulatrix-intern",
    branch: "work",
    organization: "PT Formulatrix Indonesia (Bandung Innovation Lab)",
    role: {
      en: "Research Engineer (Intern)",
      id: "Research Engineer (Magang)",
    },
    period: "Jul 2025 - Dec 2025",
    location: "Bandung, Indonesia",
    bullets: [
      {
        en: "Developed CANopen implementations across Raspberry Pi and bare-metal microcontrollers (LPC1769, STM32F407), migrating from Python PoC to non-HAL embedded C.",
        id: "Mengembangkan implementasi CANopen di Raspberry Pi serta mikrokontroler bare-metal (LPC1769, STM32F407), bermigrasi dari PoC Python ke C embedded non-HAL.",
      },
      {
        en: "Built a CANopen CiA-402 compliant stepper motor drive system using TMC5160 and PK225PA with SDO/PDO communication, homing, and real-time motion control.",
        id: "Membangun sistem kendali motor stepper sesuai standar CANopen CiA-402 dengan TMC5160 dan PK225PA mencakup komunikasi SDO/PDO, homing, dan kontrol gerak real-time.",
      },
    ],
  },
  {
    id: "prasmul-edu",
    branch: "education",
    organization: "Universitas Prasetiya Mulya",
    role: {
      en: "B.Eng. in Artificial Intelligence & Robotics",
      id: "S1 Artificial Intelligence & Robotics",
    },
    period: "Aug 2022 - May 2026",
    location: "Tangerang, Indonesia",
    bullets: [
      {
        en: "Graduated with 3.88 / 4.00 GPA (146/146 credits) as a Full Scholarship Awardee of Beasiswa Bakti Indonesia (Eka Tjipta Foundation).",
        id: "Lulus dengan IPK 3.88 / 4.00 (146/146 SKS) sebagai penerima beasiswa penuh Beasiswa Bakti Indonesia (Eka Tjipta Foundation).",
      },
      {
        en: "Thesis: Lightweight CNN-Based Composition-Aware Image Cropping (CACNet) deployed to Android and Raspberry Pi edge devices.",
        id: "Skripsi: Pengembangan Model Lightweight CNN untuk Real-Time Image Cropping Berbasis Komposisi (CACNet) pada perangkat edge Android dan Raspberry Pi.",
      },
    ],
  },
  {
    id: "iais-award",
    branch: "awards-org",
    organization: "IAIS & Sari Teknologi AI-Driven Bot Competition",
    role: {
      en: "2nd Place Winner",
      id: "Juara 2 Nasional",
    },
    period: "Oct 2024",
    location: "Jakarta, Indonesia",
    bullets: [
      {
        en: "Won 2nd place among 6 institutions by deploying a multi-attribute facial recognition model (81.8% gender accuracy, 55k+ images) on a mall-roaming robot.",
        id: "Meraih juara 2 dari 6 institusi dengan men-deploy model klasifikasi atribut wajah (akurasi gender 81.8%, 55rb+ citra) pada robot mall-roaming.",
      },
    ],
  },
  {
    id: "siso-org",
    branch: "awards-org",
    organization: "STEM Prasetiya Mulya Innovation Student Organization (SISO)",
    role: {
      en: "Coordinator of Documentation & Perspective 2024 Creative Advisor",
      id: "Koordinator Divisi Dokumentasi & Strategic Advisor Creative Perspective 2024",
    },
    period: "Sep 2023 - Aug 2024",
    location: "Tangerang, Indonesia",
    bullets: [
      {
        en: "Directed documentation workflows for 6+ major academic events and provided cross-department creative direction for Perspective 2024.",
        id: "Memimpin alur dokumentasi untuk 6+ acara akademik besar serta memberikan arahan kreatif lintas departemen untuk Perspective 2024.",
      },
    ],
  },
  {
    id: "educourse-intern",
    branch: "work",
    organization: "PT Maleo Edukasi (Educourse.id)",
    role: {
      en: "Video Editor (Intern)",
      id: "Video Editor (Magang)",
    },
    period: "Jan 2023 - Feb 2023",
    location: "Tangerang, Indonesia",
    bullets: [
      {
        en: "Edited 129+ educational videos across 63 modules in one month, maintaining consistent visual and audio standards.",
        id: "Mengedit 129+ video edukasi lintas 63 modul dalam satu bulan dengan standar visual dan audio yang konsisten.",
      },
    ],
  },
  {
    id: "smanss-edu",
    branch: "education",
    organization: "SMAN Sumatera Selatan",
    role: {
      en: "High School Diploma, Science Major",
      id: "SMA Jurusan IPA",
    },
    period: "Jul 2019 - Jun 2022",
    location: "Palembang, Indonesia",
    bullets: [
      {
        en: "Full Scholarship Awardee funded by the South Sumatra Provincial Government.",
        id: "Penerima beasiswa penuh dari Pemerintah Provinsi Sumatera Selatan.",
      },
    ],
  },
];
