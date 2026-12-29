import type {
  LocalizedText,
  ProjectArchiveItem,
  ProjectCategory,
} from "@/types/portfolio";

export const archiveCopy = {
  sectionCode: "SEC-04",
  sectionTitle: {
    en: "TEMPAD ARCHIVE & PROJECTS",
    id: "ARSIP PROJECT & DEMO",
  },
  filters: [
    { id: "all", label: { en: "ALL", id: "SEMUA" } },
    { id: "ai-cv", label: { en: "AI & EDGE CV", id: "AI & EDGE CV" } },
    { id: "enterprise-web", label: { en: "ENTERPRISE & WEB", id: "ENTERPRISE & WEB" } },
    { id: "iot-hardware", label: { en: "IOT & HARDWARE", id: "IOT & HARDWARE" } },
    { id: "creative", label: { en: "CREATIVE", id: "KREATIF" } },
  ] as { id: "all" | ProjectCategory; label: LocalizedText }[],
  launchDemo: { en: "Launch Live Demo", id: "Coba Live Demo" },
  readCaseStudy: { en: "Read Case Study", id: "Lihat Detail" },
  openLiveSite: { en: "Open Live Site", id: "Buka Website" },
  viewCode: { en: "GitHub", id: "GitHub" },
  confidentialBadge: { en: "CONFIDENTIAL NDA", id: "INTERNAL NDA" },
  liveBadge: { en: "CLIENT-SIDE AI", id: "LIVE DI BROWSER" },
  modalClose: { en: "Close Detail", id: "Tutup" },
  highlightsHeading: { en: "KEY HIGHLIGHTS", id: "POIN UTAMA" },
  stackHeading: { en: "TECH STACK", id: "TECH STACK" },
  confidentialNote: {
    en: "Internal corporate project. Source code, client names, and real operational figures are omitted under NDA.",
    id: "Project internal perusahaan. Source code, nama klien, dan data operasional asli tidak ditampilkan karena NDA.",
  },
  allProjectsBtn: {
    en: "All Projects",
    id: "Semua Proyek",
  },
  allProjectsTitle: {
    en: "COMPLETE PROJECT DIRECTORY",
    id: "DIREKTORI LENGKAP PROYEK",
  },
  searchPlaceholder: {
    en: "Search by title, stack, or case code...",
    id: "Cari judul, tech stack, atau kode kasus...",
  },
  scrollHint: {
    en: "Scroll down or use arrows to browse projects",
    id: "Scroll ke bawah atau pakai panah untuk geser proyek",
  },
  swipeHint: {
    en: "Swipe sideways to browse projects",
    id: "Geser ke samping untuk melihat proyek lain",
  },
  noMatches: {
    en: "No matching projects found.",
    id: "Tidak ada proyek yang cocok.",
  },
} as const;

export const contactCopy = {
  sectionCode: "SEC-05",
  sectionTitle: {
    en: "DISPATCH TERMINAL",
    id: "KONTAK",
  },
  headline: {
    en: "LET'S BUILD PRACTICAL AI & AUTOMATION",
    id: "MARI BANGUN SISTEM AI & OTOMASI",
  },
  body: {
    en: "Open for full-time roles and engineering collaborations in AI Engineering, Edge Computer Vision, RPA, and Full-Stack Web.",
    id: "Terbuka untuk peluang full-time maupun kolaborasi di bidang AI Engineering, Edge Computer Vision, RPA, dan Full-Stack Web.",
  },
  emailMe: { en: "Send Email", id: "Kirim Email" },
  copyEmail: { en: "Copy Email", id: "Salin Email" },
  copied: { en: "Copied", id: "Tersalin" },
  downloadCv: { en: "Download PDF", id: "Download PDF" },
  previewCv: { en: "Preview CV", id: "Lihat CV" },
} as const;

export const tempadCopy = {
  title: "TEMPAD OS // v2.6",
  fullscreenOn: { en: "Fullscreen OS", id: "Mode Fullscreen" },
  fullscreenOff: { en: "Exit Fullscreen", id: "Keluar Fullscreen" },
  close: { en: "Close TemPad", id: "Tutup TemPad" },
  apps: [
    { id: "dossier", label: { en: "DOSSIER", id: "PROFIL" } },
    { id: "ai-lab", label: { en: "AI LAB", id: "AI LAB" } },
    { id: "terminal", label: { en: "TERMINAL", id: "TERMINAL" } },
    { id: "files", label: { en: "ARCHIVE", id: "ARSIP" } },
    { id: "config", label: { en: "CONFIG", id: "PENGATURAN" } },
  ] as const,
} as const;

export const projectArchiveItems: ProjectArchiveItem[] = [
  {
    id: "cacnet-edge",
    fileCode: "FILE-01",
    title: {
      en: "Lightweight CACNet for Edge Devices",
      id: "Lightweight CACNet untuk Perangkat Edge",
    },
    category: "ai-cv",
    tier: "flagship",
    summary: {
      en: "Thesis research replacing CACNet's heavy VGG-16 backbone with 6 lightweight CNNs for real-time composition-aware auto-cropping on Android and Raspberry Pi.",
      id: "Skripsi mengganti backbone berat VGG-16 pada CACNet dengan 6 arsitektur lightweight CNN untuk auto-cropping berbasis komposisi real-time di Android dan Raspberry Pi.",
    },
    highlights: [
      {
        en: "Benchmarked MobileNetV2, MobileNetV3-Small, ShuffleNetV2, EfficientNet-B0, GhostNet, and RepViT across KU-PCP, FCDB, FLMS, and PICD-8 Core.",
        id: "Membandingkan 6 backbone lightweight pada dataset KU-PCP, FCDB, FLMS, dan PICD-8 Core across format FP32, FP16, dan INT8.",
      },
      {
        en: "Selected MobileNetV2 TFLite FP16 (10.35 MB) as the best balance of crop IoU, composition accuracy, and Android CPU/GPU stability.",
        id: "Memilih MobileNetV2 TFLite FP16 (10.35 MB) sebagai konfigurasi paling seimbang untuk kualitas crop, akurasi komposisi, dan stabilitas Android.",
      },
    ],
    techStack: ["PyTorch", "ONNX", "TFLite", "MobileNetV2", "Android Kotlin", "Raspberry Pi"],
    demoType: "onnx-cacnet",
    demoUrl: null,
    repoUrl: "https://github.com/aprioadam09/CACNet-Modification",
    thumbnailSrc: "/projects/cacnet-edge.webp",
    confidential: false,
    metrics: [
      { label: { en: "Best Model", id: "Model Terbaik" }, value: "10.35 MB" },
      { label: { en: "Backbones", id: "Backbone" }, value: "6 CNNs" },
    ],
  },
  {
    id: "sibi-detector",
    fileCode: "FILE-02",
    title: {
      en: "SIBI Sign Language Recognition",
      id: "Deteksi Bahasa Isyarat SIBI Real-Time",
    },
    category: "ai-cv",
    tier: "flagship",
    summary: {
      en: "Real-time Indonesian Sign Language (SIBI) A-Z hand gesture detector trained on a curated Kaggle dataset using MediaPipe Gesture Recognizer.",
      id: "Sistem deteksi bahasa isyarat SIBI huruf A-Z secara real-time menggunakan MediaPipe Gesture Recognizer dengan dataset yang dikurasi sendiri di Kaggle.",
    },
    highlights: [
      {
        en: "Collected, cleaned, and labeled a custom SIBI A-Z hand gesture dataset published on Kaggle.",
        id: "Mengumpulkan, membersihkan, dan melabeli dataset gestur tangan SIBI A-Z secara mandiri hingga dipublikasikan di Kaggle.",
      },
      {
        en: "Engineered adjustable confidence threshold, cooldown, and consecutive-frame confirmation to stabilize live sentence building.",
        id: "Menerapkan pengatur threshold, cooldown, dan konfirmasi frame beruntun agar pembentukan kalimat dari webcam stabil.",
      },
    ],
    techStack: ["Python", "MediaPipe", "TFLite", "OpenCV", "Flask", "JavaScript"],
    demoType: "mediapipe-sibi",
    demoUrl: null,
    repoUrl: "https://github.com/yukidamanik19/SIBI-Detector",
    thumbnailSrc: "/projects/sibi-detector.webp",
    confidential: false,
    metrics: [
      { label: { en: "Task Bundle", id: "Ukuran Model" }, value: "8.08 MB" },
      { label: { en: "Classes", id: "Kelas Huruf" }, value: "A - Z" },
    ],
  },
  {
    id: "local-rag-platform",
    fileCode: "FILE-03",
    title: {
      en: "Local RAG Platform",
      id: "Platform Local RAG (Offline)",
    },
    category: "ai-cv",
    tier: "flagship",
    summary: {
      en: "End-to-end private Retrieval-Augmented Generation backend for TXT and PDF documents powered by Ollama, Qdrant, FastAPI, and Docker Compose.",
      id: "Pipeline Retrieval-Augmented Generation lokal untuk dokumen TXT dan PDF menggunakan Ollama, Qdrant, FastAPI, dan Docker Compose.",
    },
    highlights: [
      {
        en: "Implemented paragraph-aware chunking, 768-dim nomic-embed-text embeddings, Qdrant cosine search, and grounded Qwen3:4B answers.",
        id: "Mengimplementasikan chunking berbasis paragraf, embedding 768-dimensi nomic-embed-text, pencarian cosine Qdrant, dan jawaban grounded Qwen3:4B.",
      },
      {
        en: "Containerized with Docker Compose and verified ingestion, search, and error handling through 11 automated pytest tests.",
        id: "Dikemas dengan Docker Compose serta diuji melalui 11 automated pytest tests untuk validasi upload dan retrieval.",
      },
    ],
    techStack: ["Python", "FastAPI", "Ollama", "Qdrant", "Docker", "Pytest"],
    demoType: "rag-simulator",
    demoUrl: null,
    repoUrl: "https://github.com/aprioadam09/local-rag-platform",
    confidential: false,
    metrics: [
      { label: { en: "Embedding", id: "Embedding" }, value: "768-dim" },
      { label: { en: "Automated Tests", id: "Tes Otomatis" }, value: "11 Pytest" },
    ],
  },
  {
    id: "siaga-naru",
    fileCode: "FILE-04",
    title: {
      en: "Peak-Season Operational Dashboard",
      id: "Dashboard Operasional Siaga NARU",
    },
    category: "enterprise-web",
    tier: "flagship",
    summary: {
      en: "Real-time multi-channel service SLA monitoring dashboard with Apache ECharts trends, AI executive summaries, 1440px report capture, and UiPath RPA hooks.",
      id: "Dashboard pemantauan SLA layanan multi-kanal real-time dengan grafik Apache ECharts, ringkasan eksekutif AI, export laporan 1440px, dan integrasi RPA UiPath.",
    },
    highlights: [
      {
        en: "Zero-database architecture pulling live operational spreadsheets with in-memory TTL caching and zero-CLS responsive layouts.",
        id: "Arsitektur tanpa database yang membaca spreadsheet operasional langsung dengan in-memory TTL cache dan layout responsif.",
      },
      {
        en: "Automated structured WhatsApp Posko reporting with deterministic JSON formatting and Playwright E2E regression tests.",
        id: "Mengotomatiskan format laporan WhatsApp Posko berbasis AI dengan output JSON terstruktur dan pengujian Playwright E2E.",
      },
    ],
    techStack: ["Next.js", "TypeScript", "Apache ECharts", "Tailwind CSS", "Playwright", "RPA"],
    demoType: "case-study-confidential",
    demoUrl: null,
    repoUrl: null,
    confidential: true,
    metrics: [
      { label: { en: "Channels", id: "Kanal Pantau" }, value: "5 Live" },
      { label: { en: "Export", id: "Export" }, value: "1440px HD" },
    ],
  },
  {
    id: "enterprise-payroll",
    fileCode: "FILE-05",
    title: {
      en: "Enterprise AI Payroll & Profitability OS",
      id: "Platform Otomasi Payroll & Profitabilitas AI",
    },
    category: "enterprise-web",
    tier: "flagship",
    summary: {
      en: "Hybrid Next.js and Python FastAPI platform automating multi-document payroll auditing via a 2-gate deterministic + Gemini LLM validation engine.",
      id: "Platform hybrid Next.js dan Python FastAPI yang mengotomatiskan audit dokumen payroll dengan engine validasi 2-gate deterministik + Gemini LLM.",
    },
    highlights: [
      {
        en: "Designed Gate 1 and Gate 2 cross-document reconciliation engines with fallback LLM routing and audit provenance trails.",
        id: "Merancang engine rekonsiliasi lintas dokumen Gate 1 & Gate 2 lengkap dengan LLM fallback router dan jejak audit.",
      },
      {
        en: "Built executive KPI, operations queue, and multi-year profitability views backed by Prisma, Neon PostgreSQL, and automated load/security tests.",
        id: "Membangun tampilan executive KPI, antrean operasional, dan analisis profitabilitas berbasis Prisma, Neon PostgreSQL, serta suite load & security test.",
      },
    ],
    techStack: ["Next.js", "FastAPI", "Python", "Gemini LLM", "Prisma", "PostgreSQL"],
    demoType: "case-study-confidential",
    demoUrl: null,
    repoUrl: null,
    confidential: true,
    metrics: [
      { label: { en: "Validation", id: "Validasi" }, value: "2-Gate AI" },
      { label: { en: "QA Suite", id: "Suite QA" }, value: "Unit+E2E" },
    ],
  },
  {
    id: "facial-attribute-bot",
    fileCode: "FILE-06",
    title: {
      en: "Facial Attribute Recognition Robot",
      id: "Robot Klasifikasi Atribut Wajah",
    },
    category: "ai-cv",
    tier: "selected",
    summary: {
      en: "2nd Place Winner at the IAIS & Sari Teknologi AI-Driven Bot Competition. Multi-task CNN predicting age, gender, and emotion on a mall-roaming robot.",
      id: "Juara 2 Kompetisi AI-Driven Bot IAIS & Sari Teknologi. Model CNN multi-tugas untuk prediksi usia, gender, dan emosi di robot mall-roaming.",
    },
    highlights: [
      {
        en: "Trained on 55,000+ images from UTKFace and FER2013, achieving 81.8% gender accuracy for personalized recommendations.",
        id: "Dilatih pada 55.000+ gambar UTKFace dan FER2013 dengan akurasi gender 81.8% untuk sistem rekomendasi personal.",
      },
    ],
    techStack: ["Python", "TensorFlow", "OpenCV", "CNN", "UTKFace", "FER2013"],
    demoType: "case-study",
    demoUrl: null,
    repoUrl: null,
    confidential: false,
    metrics: [
      { label: { en: "Award", id: "Prestasi" }, value: "2nd Place" },
      { label: { en: "Dataset", id: "Dataset" }, value: "55k+ Imgs" },
    ],
  },
  {
    id: "corporate-spy",
    fileCode: "FILE-07",
    title: {
      en: "Corporate Spy Multiplayer Game",
      id: "Corporate Spy (Web Boardgame Multiplayer)",
    },
    category: "enterprise-web",
    tier: "selected",
    summary: {
      en: "Real-time hybrid social deduction web boardgame built with React, Vite, and Cloudflare Workers with QR lobby join and multi-client Playwright E2E tests.",
      id: "Web boardgame social deduction multiplayer real-time dibangun dengan React, Vite, dan Cloudflare Workers lengkap dengan QR lobby dan tes E2E multi-client.",
    },
    highlights: [
      {
        en: "Implemented Auto-Flow phase timers, private moderator role views, and multi-client state synchronization on Cloudflare Workers.",
        id: "Menerapkan timer fase otomatis, privasi peran moderator, dan sinkronisasi state multi-pemain di Cloudflare Workers.",
      },
    ],
    techStack: ["React", "TypeScript", "Vite", "Cloudflare Workers", "Playwright"],
    demoType: "case-study",
    demoUrl: null,
    repoUrl: null,
    thumbnailSrc: "/projects/corporate-spy.webp",
    confidential: false,
  },
  {
    id: "11th-intake",
    fileCode: "FILE-08",
    title: {
      en: "11th Intake Digital Yearbook",
      id: "Digital Yearbook 11th Intake SMANSS",
    },
    category: "enterprise-web",
    tier: "selected",
    summary: {
      en: "Interactive alumni digital yearbook web app with Framer Motion transitions, instant student search/filter, Zod schema validation, and Vitest test coverage.",
      id: "Aplikasi web buku tahunan digital interaktif dengan animasi Framer Motion, pencarian alumni instan, validasi Zod, dan unit test Vitest.",
    },
    highlights: [
      {
        en: "Shipped production Next.js application with 74 commits, OpenGraph artwork, and Vercel Web Analytics.",
        id: "Dirilis ke produksi di Vercel dengan 74 commit, OpenGraph custom, dan Vercel Web Analytics.",
      },
    ],
    techStack: ["Next.js", "TypeScript", "Framer Motion", "Tailwind CSS", "Vitest"],
    demoType: "external-live",
    demoUrl: "https://11thintake.my.id",
    repoUrl: "https://github.com/aprioadam09/11th-intake",
    thumbnailSrc: "/projects/11th-intake.webp",
    confidential: false,
  },
  {
    id: "iot-weather-station",
    fileCode: "FILE-09",
    title: {
      en: "IoT Weather Station & AWS Cloud",
      id: "Stasiun Cuaca IoT & Cloud AWS",
    },
    category: "iot-hardware",
    tier: "archive",
    summary: {
      en: "Led a 4-person team building an ESP32 + MQTT + Node-RED + SQLite weather monitoring pipeline deployed on AWS EC2 with historical trend charts.",
      id: "Memimpin tim 4 orang membangun pipeline pemantauan cuaca ESP32 + MQTT + Node-RED + SQLite di AWS EC2 lengkap dengan grafik historis.",
    },
    highlights: [
      {
        en: "Architected end-to-end sensor acquisition (DHT22, anemometer) through Mosquitto/HiveMQ MQTT to Node-RED dashboards.",
        id: "Merancang arsitektur penuh dari sensor (DHT22, anemometer) lewat broker MQTT ke dashboard Node-RED dan penyimpanan SQLite.",
      },
    ],
    techStack: ["ESP32", "C++", "MQTT", "Node-RED", "SQLite", "AWS EC2"],
    demoType: "case-study",
    demoUrl: null,
    repoUrl: null,
    thumbnailSrc: "/projects/iot-weather-station.webp",
    confidential: false,
  },
  {
    id: "dompetkos-ai",
    fileCode: "FILE-10",
    title: {
      en: "DompetKos AI Finance Extractor",
      id: "DompetKos AI (Ekstraktor Keuangan LLM)",
    },
    category: "ai-cv",
    tier: "archive",
    summary: {
      en: "Indonesian natural-language LLM personal finance assistant extracting structured expense records from casual chat input with a Streamlit analytics dashboard.",
      id: "Asisten keuangan pribadi berbasis LLM bahasa Indonesia yang mengubah catatan teks santai menjadi data transaksi terstruktur di dashboard Streamlit.",
    },
    highlights: [
      {
        en: "Built structured extraction pipeline with schema validation and monthly category analytics.",
        id: "Membangun pipeline ekstraksi teks natural ke JSON tervalidasi lengkap dengan analitik pengeluaran bulanan.",
      },
    ],
    techStack: ["Python", "LLM", "Streamlit", "SQLite"],
    demoType: "case-study",
    demoUrl: null,
    repoUrl: "https://github.com/aprioadam09/dompetkos-ai",
    confidential: false,
  },
  {
    id: "remotion-video",
    fileCode: "FILE-11",
    title: {
      en: "Programmatic Motion Video (Remotion)",
      id: "Video Motion Programatik (Remotion)",
    },
    category: "creative",
    tier: "archive",
    summary: {
      en: "Code-driven 60fps lyric and year-in-review motion graphics built with React, Remotion, and Shiki syntax highlighting.",
      id: "Animasi video lirik dan recap 60fps yang dibangun sepenuhnya dengan kode React, Remotion, dan Shiki.",
    },
    highlights: [
      {
        en: "Rendered automated 60fps vertical story recaps combining audio sync with programmatic React compositions.",
        id: "Menghasilkan video recap 60fps otomatis dengan sinkronisasi audio dan komposisi React.",
      },
    ],
    techStack: ["React", "TypeScript", "Remotion", "Shiki"],
    demoType: "case-study",
    demoUrl: null,
    repoUrl: null,
    thumbnailSrc: "/projects/remotion-video.webp",
    confidential: false,
  },
];
