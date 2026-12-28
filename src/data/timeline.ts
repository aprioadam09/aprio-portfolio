import type { LocalizedText, TimelineBranch, TimelineEntry } from "@/types/portfolio";

export interface TimelineNodeCoord extends TimelineEntry {
  shortLabel: string;
  yearTag: string;
  isMainSpine: boolean;
  x: number;
  y: number;
  anchorX: number;
}

/**
 * Shared mathematical Sacred Timeline spine curve so every main node and
 * every branch anchor connects to the spine with 0px gap.
 */
export function getSpineY(x: number): number {
  return Number(
    (110 + Math.sin(((x - 20) / 960) * Math.PI * 3) * 4.5).toFixed(2),
  );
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
    { id: "awards-org", label: { en: "BRANCHES (ORG & AWARDS)", id: "CABANG (ORG & PRESTASI)" } },
  ] as { id: "all" | TimelineBranch; label: LocalizedText }[],
  branchBadges: {
    work: { en: "SACRED // WORK", id: "SACRED // KERJA" },
    education: { en: "SACRED // EDUCATION", id: "SACRED // PENDIDIKAN" },
    "awards-org": { en: "BRANCH // ORG & AWARD", id: "CABANG // ORG & PRESTASI" },
  } as Record<TimelineBranch, LocalizedText>,
  prevLabel: { en: "Previous", id: "Sebelumnya" },
  nextLabel: { en: "Next", id: "Berikutnya" },
  redlineLabel: { en: "REDLINE THRESHOLD", id: "BATAS REDLINE" },
  branchHint: {
    en: "Scroll glides the Sacred Timeline (Education & Work). Click any branch for Org & Awards.",
    id: "Scroll menyusuri Sacred Timeline (Pendidikan & Kerja). Klik cabang untuk Org & Prestasi.",
  },
} as const;

export const timelineEntries: TimelineNodeCoord[] = [
  // ================= MAIN SACRED TIMELINE (EDUCATION + WORK) =================
  {
    id: "smanss-edu",
    branch: "education",
    isMainSpine: true,
    shortLabel: "SMANSS",
    yearTag: "2019",
    x: 90,
    y: getSpineY(90),
    anchorX: 90,
    organization: "SMAN Sumatera Selatan",
    role: {
      en: "High School Diploma, Science Major · Final Average 91.9",
      id: "SMA Jurusan IPA · Nilai Akhir Rata-Rata 91.9",
    },
    period: "Jul 2019 - Jun 2022",
    location: "Palembang",
    bullets: [
      {
        en: "Graduated with a 91.9 final average score under an international boarding program combining the National Standard and Cambridge curricula.",
        id: "Menyelesaikan studi dengan nilai akhir rata-rata 91.9 di sekolah berasrama berbasis Kurikulum Nasional dan International Cambridge.",
      },
      {
        en: "Led boarding student governance as Boys Coordinator (House Family Officer, 2021), coordinating daily discipline, mentorship, and student welfare.",
        id: "Memimpin kepengurusan asrama putra sebagai Boys Coordinator (House Family Officer, 2021) untuk koordinasi disiplin, pendampingan, dan kegiatan siswa.",
      },
      {
        en: "Earned a 100% Full Scholarship funded by the South Sumatra Provincial Government across all three academic years.",
        id: "Meraih beasiswa penuh 100% dari Pemerintah Provinsi Sumatera Selatan sepanjang tiga tahun masa pendidikan.",
      },
    ],
  },
  {
    id: "prasmul-edu",
    branch: "education",
    isMainSpine: true,
    shortLabel: "PRASMUL",
    yearTag: "2022",
    x: 245,
    y: getSpineY(245),
    anchorX: 245,
    organization: "Universitas Prasetiya Mulya",
    role: {
      en: "B.Eng. Artificial Intelligence & Robotics · GPA 3.88 / 4.00",
      id: "S1 Artificial Intelligence & Robotics · IPK 3.88 / 4.00",
    },
    period: "Aug 2022 - May 2026",
    location: "Tangerang",
    bullets: [
      {
        en: "Graduated with a 3.88/4.00 Cumulative GPA (146/146 credits) as a Full Scholarship Awardee of Beasiswa Bakti Indonesia (Eka Tjipta Foundation).",
        id: "Lulus dengan IPK 3.88/4.00 (146/146 SKS) sebagai penerima beasiswa penuh Beasiswa Bakti Indonesia dari Eka Tjipta Foundation.",
      },
      {
        en: "Engineered a Lightweight CNN Composition-Aware Image Cropping (CACNet) thesis replacing VGG-16 with 6 edge backbones benchmarked across 4 datasets.",
        id: "Merancang skripsi Lightweight CNN Composition-Aware Image Cropping (CACNet) dengan 6 backbone edge yang diuji pada 4 dataset dan TFLite/ONNX.",
      },
      {
        en: "Delivered end-to-end coursework systems in Computer Vision, Machine Learning, Microprocessor Systems, and Database Systems.",
        id: "Menyelesaikan berbagai proyek terapan di bidang Computer Vision, Machine Learning, Sistem Mikroprosesor, dan Sistem Basis Data.",
      },
    ],
  },
  {
    id: "educourse-intern",
    branch: "work",
    isMainSpine: true,
    shortLabel: "EDUCOURSE",
    yearTag: "2023",
    x: 410,
    y: getSpineY(410),
    anchorX: 410,
    organization: "PT Maleo Edukasi (Educourse.id)",
    role: {
      en: "Video Editor (Internship)",
      id: "Video Editor (Magang)",
    },
    period: "Jan 2023 - Feb 2023",
    location: "Tangerang",
    bullets: [
      {
        en: "Edited and delivered 129+ educational videos spanning 63 technical and language course modules within a 1-month production sprint.",
        id: "Mengedit dan merilis 129+ video edukasi untuk 63 modul kursus teknis dan bahasa dalam sprint produksi 1 bulan.",
      },
      {
        en: "Standardized motion templates, color grading, and audio leveling to maintain uniform visual and sound quality across all learning tracks.",
        id: "Menyusun standar template grafis, koreksi warna, dan penyelarasan audio agar kualitas visual serta suara konsisten di seluruh modul.",
      },
      {
        en: "Streamlined post-production handoff workflows with curriculum instructors to meet 100% of weekly publishing deadlines.",
        id: "Mempercepat alur revisi pascaproduksi bersama tim pengajar sehingga 100% target rilis mingguan terpenuhi tepat waktu.",
      },
    ],
  },
  {
    id: "formulatrix-intern",
    branch: "work",
    isMainSpine: true,
    shortLabel: "FORMULATRIX",
    yearTag: "2025",
    x: 585,
    y: getSpineY(585),
    anchorX: 585,
    organization: "PT Formulatrix Indonesia (Bandung Innovation Lab)",
    role: {
      en: "Research Engineer (Internship)",
      id: "Research Engineer (Magang)",
    },
    period: "Jul 2025 - Dec 2025",
    location: "Bandung",
    bullets: [
      {
        en: "Developed CANopen protocol stacks across Raspberry Pi and bare-metal microcontrollers (LPC1769, STM32F407), migrating Python/HAL PoCs to non-HAL C.",
        id: "Mengembangkan protokol CANopen di Raspberry Pi dan mikrokontroler bare-metal (LPC1769, STM32F407), memigrasikan PoC Python/HAL ke C non-HAL.",
      },
      {
        en: "Engineered a CANopen CiA-402 compliant stepper drive (TMC5160 + PK225PA) implementing SDO/PDO communication, state machines, and homing sequences.",
        id: "Merancang sistem penggerak motor stepper CANopen CiA-402 (TMC5160 + PK225PA) dengan komunikasi SDO/PDO, state machine, dan homing real-time.",
      },
      {
        en: "Validated real-time motion control reliability through hardware-in-the-loop bus diagnostics and deterministic firmware timing checks.",
        id: "Memvalidasi keandalan kontrol gerak real-time melalui pengujian bus CANopen langsung pada perangkat keras dan verifikasi timing firmware.",
      },
    ],
  },
  {
    id: "quipper-intern",
    branch: "work",
    isMainSpine: true,
    shortLabel: "QUIPPER",
    yearTag: "2026",
    x: 755,
    y: getSpineY(755),
    anchorX: 755,
    organization: "PT Quipper Edukasi Indonesia",
    role: {
      en: "AI Intern, Content Division",
      id: "AI Intern, Divisi Konten",
    },
    period: "Feb 2026 - May 2026",
    location: "Jakarta",
    bullets: [
      {
        en: "Audited and refactored generative AI prompt workflows for Kurnas learning content, improving structural consistency across textbooks, quizzes, and summaries.",
        id: "Mengaudit dan mengoptimalkan workflow prompt Generative AI untuk produksi buku, kuis, dan ringkasan Kurnas agar konsisten secara akademik.",
      },
      {
        en: "Designed modular AI content pipelines that accelerated educational material drafting while enforcing strict curriculum quality assurance.",
        id: "Merancang pipeline konten berbasis AI yang mempercepat penyusunan materi ajar sambil menjaga standar quality assurance kurikulum.",
      },
      {
        en: "Authored Standard Operating Procedures (SOPs) and validation playbooks for Claude Skill-based question variant generation and error checking.",
        id: "Menyusun Standard Operating Procedure (SOP) dan panduan validasi untuk pembuatan variasi soal berbasis Claude Skill beserta pengecekan eror.",
      },
    ],
  },
  {
    id: "infomedia-intern",
    branch: "work",
    isMainSpine: true,
    shortLabel: "INFOMEDIA",
    yearTag: "NOW",
    x: 915,
    y: getSpineY(915),
    anchorX: 915,
    organization: "PT Infomedia Nusantara (Telkom Group)",
    role: {
      en: "Junior AI & RPA Engineer (Internship)",
      id: "Junior AI & RPA Engineer (Magang)",
    },
    period: "Aug 2026 - Present",
    location: "Operation Performance & Assurance (OPC)",
    bullets: [
      {
        en: "Architects an enterprise AI payroll validation and profitability platform using Next.js, FastAPI, a 2-gate rule + Gemini LLM engine, and PostgreSQL.",
        id: "Membangun platform validasi payroll dan analisis profitabilitas enterprise dengan Next.js, FastAPI, engine 2-gate + Gemini LLM, dan PostgreSQL.",
      },
      {
        en: "Develops the Siaga NARU operational monitoring dashboard integrating Apache ECharts, automated Google Sheets pipelines, and AI executive summaries.",
        id: "Mengembangkan dashboard pemantauan operasional Siaga NARU dengan Apache ECharts, sinkronisasi Google Sheets otomatis, dan ringkasan AI.",
      },
      {
        en: "Integrates Robotic Process Automation (RPA) hooks with UiPath to streamline cross-unit operational assurance and eliminate manual data reconciliation.",
        id: "Mengintegrasikan Robotic Process Automation (RPA) berbasis UiPath untuk memangkas rekonsiliasi data manual lintas unit operasional.",
      },
    ],
  },

  // ================= CLICKABLE BRANCHES (ALL ORG & ACHIEVEMENTS FROM CV) =================
  {
    id: "felsi-2021",
    branch: "awards-org",
    isMainSpine: false,
    shortLabel: "FELSI GOLD",
    yearTag: "2021",
    x: 155,
    y: 52,
    anchorX: 115,
    organization: "Festival Literasi Siswa Indonesia 2021 (Puspresnas)",
    role: {
      en: "Gold Medalist — National Photography Competition",
      id: "Medali Emas — Lomba Fotografi Nasional",
    },
    period: "Oct 2021",
    location: "Palembang",
    bullets: [
      {
        en: "Won the National Gold Medal in the Puspresnas Photography Competition using visual storytelling and photo-series composition techniques.",
        id: "Meraih Medali Emas tingkat nasional pada Festival Literasi Siswa Indonesia (Puspresnas) melalui teknik fotografi seri bercerita.",
      },
      {
        en: "Directed narrative sequencing, lighting balance, and framing consistency across a multi-frame documentary photo essay.",
        id: "Menyusun alur cerita visual, keseimbangan pencahayaan, dan konsistensi komposisi dalam rangkaian foto esai dokumenter.",
      },
      {
        en: "Represented South Sumatra at the national literacy showcase after passing provincial-level curation.",
        id: "Mewakili Provinsi Sumatera Selatan di ajang literasi tingkat nasional setelah lolos seleksi kurasi provinsi.",
      },
    ],
  },
  {
    id: "leadership-2022",
    branch: "awards-org",
    isMainSpine: false,
    shortLabel: "LEADERSHIP",
    yearTag: "2022",
    x: 205,
    y: 168,
    anchorX: 155,
    organization: "Graduation of Eleventh Intake — SMAN Sumatera Selatan",
    role: {
      en: "Leadership Awardee",
      id: "Penerima Penghargaan Kepemimpinan",
    },
    period: "Jun 2022",
    location: "Palembang",
    bullets: [
      {
        en: "Honored as one of the top graduating students with outstanding leadership impact across the Eleventh Intake cohort.",
        id: "Terpilih sebagai salah satu lulusan terbaik dengan kontribusi kepemimpinan menonjol di angkatan Eleventh Intake.",
      },
      {
        en: "Recognized for leading dormitory governance as Boys Coordinator (House Family Officer) and mentoring junior boarding cohorts.",
        id: "Diapresiasi atas peran memimpin organisasi asrama sebagai Boys Coordinator (House Family Officer) dan membina angkatan junior.",
      },
      {
        en: "Balanced student organization leadership with a 91.9 final academic average throughout the boarding program.",
        id: "Menjaga keseimbangan kepemimpinan organisasi asrama sekaligus mempertahankan nilai akhir rata-rata 91.9.",
      },
    ],
  },
  {
    id: "sfd-2023",
    branch: "awards-org",
    isMainSpine: false,
    shortLabel: "SFD 2023",
    yearTag: "2022-23",
    x: 335,
    y: 52,
    anchorX: 290,
    organization: "Science Fun Day 2023 — SISO Universitas Prasetiya Mulya",
    role: {
      en: "Coordinator of Documentation Division",
      id: "Koordinator Divisi Dokumentasi",
    },
    period: "Oct 2022 - Jun 2023",
    location: "Tangerang",
    bullets: [
      {
        en: "Supervised end-to-end multimedia production across 3 large-scale STEM outreach events covering recaps, teasers, testimonials, and intro videos.",
        id: "Mengawasi produksi multimedia menyeluruh untuk 3 acara besar STEM meliputi video recap, teaser, testimoni, dan video pembuka.",
      },
      {
        en: "Coordinated camera coverage schedules, shot lists, and post-production timelines across student volunteers during live event execution.",
        id: "Mengatur jadwal liputan kamera, daftar bidikan, dan lini masa editing bersama tim dokumentasi saat pelaksanaan acara.",
      },
      {
        en: "Delivered branded promotional assets that strengthened event visibility across campus and participating schools.",
        id: "Menghasilkan aset visual promosi yang memperkuat publikasi acara di lingkungan kampus dan sekolah peserta.",
      },
    ],
  },
  {
    id: "siso-org",
    branch: "awards-org",
    isMainSpine: false,
    shortLabel: "SISO PRASMUL",
    yearTag: "2023-24",
    x: 385,
    y: 168,
    anchorX: 330,
    organization: "STEM Prasetiya Mulya Innovation Student Organization (SISO)",
    role: {
      en: "Coordinator of Documentation Division",
      id: "Koordinator Divisi Dokumentasi",
    },
    period: "Sep 2023 - Aug 2024",
    location: "Tangerang",
    bullets: [
      {
        en: "Led a 2-member documentation team producing multimedia assets for 6+ major academic and STEM innovation events.",
        id: "Memimpin tim dokumentasi beranggotakan 2 orang dalam memproduksi konten multimedia untuk 6+ acara akademik dan inovasi STEM.",
      },
      {
        en: "Managed full documentation workflows from pre-event planning and task allocation to on-site shooting, editing, and final delivery.",
        id: "Mengelola alur kerja dokumentasi mulai dari perencanaan, pembagian tugas, eksekusi lapangan, editing, hingga rilis akhir.",
      },
      {
        en: "Produced recap videos, speaker interviews, and aftermovies maintaining cohesive branding across the 2023–2024 term.",
        id: "Memproduksi video recap, wawancara narasumber, dan aftermovie dengan standar branding konsisten sepanjang periode 2023–2024.",
      },
    ],
  },
  {
    id: "jessup-2024",
    branch: "awards-org",
    isMainSpine: false,
    shortLabel: "JESSUP 2024",
    yearTag: "2024",
    x: 495,
    y: 52,
    anchorX: 450,
    organization: "Philip C. Jessup International Law Moot Court Competition 2024",
    role: {
      en: "Multimedia and Documentation Division",
      id: "Divisi Multimedia & Dokumentasi",
    },
    period: "Oct 2023 - Feb 2024",
    location: "Tangerang",
    bullets: [
      {
        en: "Produced animated logo loops and ceremonial opening videos featured on the main stage during the competition award night.",
        id: "Memproduksi animasi logo loop dan video pembuka seremonial yang ditayangkan di panggung utama malam penganugerahan.",
      },
      {
        en: "Supported live multi-session event documentation for international law moot court rounds and formal ceremonies.",
        id: "Mendukung dokumentasi langsung lintas sesi untuk rangkaian sidang moot court hukum internasional dan upacara resmi.",
      },
      {
        en: "Delivered stage-ready visual assets aligned with competition guidelines under tight tournament deadlines.",
        id: "Menyiapkan aset visual siap tayang sesuai pedoman resmi kompetisi dalam tenggat waktu turnamen yang ketat.",
      },
    ],
  },
  {
    id: "perspective-2024",
    branch: "awards-org",
    isMainSpine: false,
    shortLabel: "PERSPECTIVE",
    yearTag: "2024",
    x: 530,
    y: 168,
    anchorX: 475,
    organization: "Perspective 2024 — SISO Universitas Prasetiya Mulya",
    role: {
      en: "Strategic Advisor Creative",
      id: "Strategic Advisor Creative",
    },
    period: "Oct 2023 - Mar 2024",
    location: "Tangerang",
    bullets: [
      {
        en: "Provided creative direction and visual strategy guidance to cross-department documentation and design teams.",
        id: "Memberikan arahan kreatif dan strategi visual kepada tim dokumentasi serta desain lintas divisi.",
      },
      {
        en: "Established cohesive event branding standards across promotional media, stage visuals, and post-event coverage.",
        id: "Menetapkan standar branding acara yang selaras untuk media promosi, visual panggung, dan liputan pasca-acara.",
      },
      {
        en: "Reviewed production milestones to ensure visual consistency and timely asset delivery across departments.",
        id: "Meninjau capaian produksi lintas divisi untuk menjaga konsistensi visual dan ketepatan jadwal publikasi.",
      },
    ],
  },
  {
    id: "iais-award",
    branch: "awards-org",
    isMainSpine: false,
    shortLabel: "2ND AI BOT",
    yearTag: "2024",
    x: 685,
    y: 168,
    anchorX: 635,
    organization: "AI-Driven Bot Competition — IAIS & Sari Teknologi",
    role: {
      en: "2nd Place Winner (National)",
      id: "Juara 2 Nasional",
    },
    period: "Oct 2024",
    location: "Jakarta",
    bullets: [
      {
        en: "Secured 2nd Place among 6 competing institutions by deploying a real-time facial attribute recognition model on a mall-roaming robot.",
        id: "Meraih Juara 2 dari 6 institusi peserta dengan men-deploy model klasifikasi atribut wajah real-time pada robot mall-roaming.",
      },
      {
        en: "Trained CNN demographic and emotion classifiers on 55,000+ UTKFace and FER2013 images, achieving 81.8% gender classification accuracy.",
        id: "Melatih model CNN demografi dan ekspresi menggunakan 55.000+ citra UTKFace dan FER2013 dengan akurasi gender 81.8%.",
      },
      {
        en: "Connected live vision inference outputs to personalized visitor recommendation responses during on-site competition demos.",
        id: "Menghubungkan hasil inferensi visi komputer secara langsung dengan rekomendasi pengunjung saat demonstrasi kompetisi.",
      },
    ],
  },
];
