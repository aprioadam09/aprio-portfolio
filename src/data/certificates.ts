import type { LocalizedText } from "@/types/portfolio";

export interface CertificateRecord {
  id: string;
  title: string;
  issuer: string;
  date: string;
  category: string;
  filePath?: string;
  fileType?: "pdf" | "image";
  summary: LocalizedText;
}

export const certificateRecords: CertificateRecord[] = [
  {
    id: "iais-ropi-2nd-place",
    title: "2nd Place Winner: AI-Driven Bot Competition (ROPI)",
    issuer: "IAIS & Sari Teknologi",
    date: "Oct 2024",
    category: "COMPETITION AWARD",
    filePath: "/certificates/iais-ropi-2nd-place.pdf",
    fileType: "pdf",
    summary: {
      en: "Awarded 2nd Place at AI & Robotic Innovation Expo 2024 for deploying a multi-task facial attribute CNN on the autonomous ROPI mall robot.",
      id: "Meraih Juara 2 di AI & Robotic Innovation Expo 2024 atas deployment model CNN multi-tugas klasifikasi atribut wajah pada robot otonom ROPI.",
    },
  },
  {
    id: "deeplearning-ai-python",
    title: "AI Python for Beginners",
    issuer: "DeepLearning.AI",
    date: "Jul 2026",
    category: "ARTIFICIAL INTELLIGENCE",
    summary: {
      en: "Completed 11.5-hour hands-on AI Python training covering LLM prompting, API integration, data extraction, and practical Python AI apps.",
      id: "Menyelesaikan pelatihan AI Python 11,5 jam mencakup prompting LLM, integrasi API, ekstraksi data, dan pembuatan aplikasi AI berbasis Python.",
    },
  },
  {
    id: "ibm-granite-codegen",
    title: "Code Generation and Optimization Using IBM Granite",
    issuer: "IBM SkillsBuild",
    date: "Oct 2025",
    category: "GENERATIVE AI",
    filePath: "/certificates/ibm-granite-code-gen.png",
    fileType: "image",
    summary: {
      en: "Applied IBM Granite models for code generation, structured prompting, and automated code optimization with >=80% assessment score.",
      id: "Menerapkan model IBM Granite untuk code generation, teknik prompting terstruktur, dan optimasi kode dengan kelulusan asesmen >=80%.",
    },
  },
  {
    id: "ibm-genai-software",
    title: "Use Generative AI for Software Development",
    issuer: "IBM SkillsBuild",
    date: "Oct 2025",
    category: "SOFTWARE & AI",
    filePath: "/certificates/ibm-genai-software-dev.png",
    fileType: "image",
    summary: {
      en: "Completed IBM SkillsBuild practical labs integrating generative AI workflows into software architecture, debugging, and code review.",
      id: "Menyelesaikan lab praktik IBM SkillsBuild untuk integrasi workflow generative AI dalam arsitektur software, debugging, dan code review.",
    },
  },
  {
    id: "dqlab-python-fundamental",
    title: "Python Fundamental for Data Science",
    issuer: "DQLab",
    date: "Aug 2024",
    category: "PROGRAMMING",
    filePath: "/certificates/dqlab-python-fundamental.pdf",
    fileType: "pdf",
    summary: {
      en: "Built core Python data processing scripts using Pandas, CSV ingestion, and Matplotlib visualization.",
      id: "Mempelajari fondasi pengolahan data Python dengan Pandas, pembacaan CSV, dan visualisasi data menggunakan Matplotlib.",
    },
  },
  {
    id: "dqlab-intro-ds-python",
    title: "Introduction to Data Science with Python",
    issuer: "DQLab",
    date: "Aug 2024",
    category: "DATA SCIENCE",
    filePath: "/certificates/dqlab-intro-ds-python.pdf",
    fileType: "pdf",
    summary: {
      en: "Mastered foundational Python syntax, data structures, and core libraries for data science workflows.",
      id: "Menguasai sintaks dasar Python, struktur data, dan library inti untuk alur kerja data science.",
    },
  },
  {
    id: "dqlab-fundamental-sql",
    title: "Fundamental SQL Using SELECT Statement",
    issuer: "DQLab",
    date: "Aug 2024",
    category: "DATABASE",
    filePath: "/certificates/dqlab-fundamental-sql.pdf",
    fileType: "pdf",
    summary: {
      en: "Applied relational database querying with SELECT, DISTINCT, WHERE, AND/OR filters, and LIMIT on real case studies.",
      id: "Menerapkan query database relasional menggunakan SELECT, DISTINCT, filter WHERE/AND/OR, dan LIMIT pada studi kasus mini project.",
    },
  },
];
