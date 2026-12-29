import { PROJECT_GALLERIES } from "@/data/projectGalleries";
import type {
  LocalizedText,
  ProjectArchiveItem,
  ProjectCategory,
  ProjectSortMode,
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
  playGame: { en: "Play Demo", id: "Mainkan Demo" },
  runTerminal: { en: "Run CLI Demo", id: "Coba di Terminal" },
  readCaseStudy: { en: "Read Case Study", id: "Lihat Detail" },
  openLiveSite: { en: "Open Live Site", id: "Buka Website" },
  viewDataset: { en: "Kaggle Dataset", id: "Dataset Kaggle" },
  viewCode: { en: "GitHub", id: "GitHub" },
  galleryHeading: { en: "PROJECT GALLERY", id: "GALERI PROYEK" },
  sortModes: [
    { id: "featured", label: { en: "FEATURED", id: "UNGGULAN" } },
    { id: "newest", label: { en: "NEWEST", id: "TERBARU" } },
    { id: "alpha", label: { en: "A-Z", id: "A-Z" } },
  ] as { id: ProjectSortMode; label: LocalizedText }[],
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

const rawProjectArchiveItems: ProjectArchiveItem[] = [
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
    sortDate: "2026-07",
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
    datasetUrl:
      "https://www.kaggle.com/datasets/aprioadam/sibi-sistem-isyarat-bahasa-indonesia/data",
    thumbnailSrc: "/projects/sibi-detector.webp",
    sortDate: "2025-06",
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
    sortDate: "2026-07",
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
    sortDate: "2026-09",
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
    sortDate: "2026-10",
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
    thumbnailSrc: "/projects/facial-attribute-bot.webp",
    sortDate: "2024-10",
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
    sortDate: "2026-11",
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
    sortDate: "2026-12",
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
    sortDate: "2025-05",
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
    sortDate: "2026-06",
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
    sortDate: "2026-12",
    confidential: false,
  },
  {
    id: "canopen-tmc",
    fileCode: "FILE-12",
    title: {
      en: "CANopen TMC5160 Motor Controller",
      id: "Kontroler Motor CANopen TMC5160",
    },
    category: "iot-hardware",
    tier: "selected",
    summary: {
      en: "Bare-metal (non-HAL) CiA 402 motion control firmware on STM32F407 using the Lely CANopen stack and TMC5160 stepper drivers with Python SDO/PDO test harnesses.",
      id: "Firmware kontrol gerak CiA 402 bare-metal (non-HAL) di STM32F407 dengan Lely CANopen stack dan driver stepper TMC5160 serta skrip uji SDO/PDO Python.",
    },
    highlights: [
      {
        en: "Implemented the full 8-state CiA 402 power drive state machine with deterministic direct-register drivers (5-10x smaller footprint than HAL).",
        id: "Mengimplementasikan state machine CiA 402 8-status penuh dengan driver register langsung yang deterministik (ukuran 5-10x lebih ringkas dari HAL).",
      },
      {
        en: "Verified real-time PDO control and SDO configuration workflows via Python Lely master test scripts.",
        id: "Memverifikasi kontrol PDO real-time dan konfigurasi SDO menggunakan skrip master pengujian Python.",
      },
    ],
    techStack: ["C", "STM32", "CANopen", "TMC5160", "CiA 402", "Python"],
    demoType: "case-study",
    demoUrl: null,
    repoUrl: "https://github.com/aprioadam09/CANopen_TMC",
    sortDate: "2026-02",
    confidential: false,
  },
  {
    id: "plc-codesys",
    fileCode: "FILE-13",
    title: {
      en: "Industrial PLC Automation (CODESYS & Modbus)",
      id: "Otomasi PLC Industri (CODESYS & Modbus)",
    },
    category: "iot-hardware",
    tier: "selected",
    summary: {
      en: "Ladder-diagram PLC automation systems built in CODESYS covering an Automatic Gate & Garage controller and a Crusher + Railway Crossing linked to Arduino over Modbus TCP.",
      id: "Sistem otomasi PLC Ladder Diagram di CODESYS mencakup kontroler Gerbang & Garasi Otomatis serta Crusher + Palang Kereta terhubung ke Arduino via Modbus TCP.",
    },
    highlights: [
      {
        en: "Engineered HMI visualizations and interlocked safety timers in CODESYS with real-time hardware register sync via MgsModbus.",
        id: "Merancang visualisasi HMI dan timer keamanan interlock di CODESYS dengan sinkronisasi register hardware lewat MgsModbus.",
      },
    ],
    techStack: ["CODESYS", "PLC LAD", "Modbus TCP", "Arduino", "C++"],
    demoType: "case-study",
    demoUrl: null,
    repoUrl: null,
    thumbnailSrc: "/projects/plc-codesys.webp",
    sortDate: "2025-05",
    confidential: false,
  },
  {
    id: "find-your-4",
    fileCode: "FILE-14",
    title: {
      en: "Find Your 4! Hardware Traffic Quiz",
      id: "Find Your 4! (Kuis Rambu Hardware)",
    },
    category: "iot-hardware",
    tier: "archive",
    summary: {
      en: "Gamified physical Connect-4 board integrated with a traffic-rule quiz built in collaboration with Product Design using Arduino, NeoPixel LED matrix, keypad, and DFPlayer audio.",
      id: "Papan fisik Connect-4 terintegrasi kuis rambu lalu lintas kolaborasi dengan Product Design menggunakan Arduino, matriks LED NeoPixel, keypad, dan audio DFPlayer.",
    },
    highlights: [
      {
        en: "Programmed 2-player column selection, LED grid win detection, LCD prompts, and MP3 sound feedback on Arduino.",
        id: "Memprogram logika 2 pemain, deteksi kemenangan grid LED NeoPixel, layar LCD, dan efek suara MP3 di Arduino.",
      },
    ],
    techStack: ["Arduino", "C++", "NeoPixel LED", "DFPlayer Mini", "LCD"],
    demoType: "case-study",
    demoUrl: null,
    repoUrl: "https://github.com/aprioadam09/Find-Your-4",
    thumbnailSrc: "/projects/find-your-4.webp",
    sortDate: "2024-06",
    confidential: false,
  },
  {
    id: "pacman-oop",
    fileCode: "FILE-15",
    title: {
      en: "Pac-Man 2D OOP Game",
      id: "Game 2D Pac-Man OOP",
    },
    category: "creative",
    tier: "selected",
    summary: {
      en: "Object-oriented 2D Pac-Man clone originally built in Processing (Java) with a custom 25x23 maze, 272 collectible coins, 2 autonomous ghosts, and ported live to HTML5 Canvas here.",
      id: "Game 2D Pac-Man berbasis OOP di Processing (Java) dengan labirin 25x23, 272 koin, 2 hantu otonom, dan kini bisa langsung dimainkan di browser lewat HTML5 Canvas.",
    },
    highlights: [
      {
        en: "Modeled Player, Ghost, Coin, and Grid Map collision classes with win/game-over state management and audio feedback.",
        id: "Memodelkan kelas Player, Ghost, Coin, dan peta grid dengan deteksi tabrakan, manajemen status menang/kalah, serta efek suara.",
      },
    ],
    techStack: ["Java", "Processing", "OOP", "HTML5 Canvas", "TypeScript"],
    demoType: "playable-pacman",
    demoUrl: null,
    repoUrl: "https://github.com/aprioadam09/Pacman-Game",
    thumbnailSrc: "/projects/pacman-oop.webp",
    sortDate: "2023-12",
    confidential: false,
  },
  {
    id: "socket-world-data",
    fileCode: "FILE-16",
    title: {
      en: "Socket Programming: World Data Server",
      id: "Socket Programming: Server Data Negara",
    },
    category: "enterprise-web",
    tier: "archive",
    summary: {
      en: "Client-server Python TCP socket application serving general and detailed country telemetry from world-data-2023.csv over localhost:8080, interactive right inside TemPad Terminal.",
      id: "Aplikasi client-server TCP socket Python yang melayani data umum & detail 195 negara dari world-data-2023.csv, kini bisa langsung dicoba di TemPad Terminal.",
    },
    highlights: [
      {
        en: "Implemented custom pipe-delimited TCP request framing (pilihan|tipe_data|negara) with JSON payload streaming and END_OF_DATA termination.",
        id: "Mengimplementasikan protokol request TCP berpemisah pipa (pilihan|tipe_data|negara) dengan streaming JSON dan penanda END_OF_DATA.",
      },
    ],
    techStack: ["Python", "TCP Sockets", "JSON", "CSV", "CLI"],
    demoType: "terminal-socket",
    demoUrl: null,
    repoUrl: "https://github.com/aprioadam09/Socket-Programming---World-Data-2023",
    thumbnailSrc: "/projects/socket-world-data.webp",
    sortDate: "2024-05",
    confidential: false,
  },
];

export const projectArchiveItems: ProjectArchiveItem[] =
  rawProjectArchiveItems.map((item) => ({
    ...item,
    gallery: PROJECT_GALLERIES[item.id],
  }));
