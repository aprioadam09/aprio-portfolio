import { certificateRecords } from "@/data/certificates";
import { profileData } from "@/data/profile";
import { projectArchiveItems } from "@/data/projects";
import { languageSkills, marqueeTracks, softSkills } from "@/data/skills";
import { timelineEntries } from "@/data/timeline";

export interface PortfolioRagChunk {
  chunkId: string;
  source: string;
  category: string;
  text: string;
}

export interface RetrievedChunk extends PortfolioRagChunk {
  score: number;
}

const BILINGUAL_SYNONYMS: Record<string, string[]> = {
  magang: ["internship", "intern", "work", "kerja", "infomedia", "quipper", "formulatrix"],
  kerja: ["work", "internship", "intern", "role", "experience", "pengalaman"],
  pengalaman: ["experience", "work", "internship", "project", "organization"],
  skripsi: ["thesis", "cacnet", "mobilenetv2", "cropping", "prasmul"],
  kuliah: ["education", "university", "prasmul", "prasetiya", "mulya", "gpa", "ipk"],
  sma: ["smanss", "high", "school", "sumatera", "selatan", "boys", "coordinator", "91.9"],
  ipk: ["gpa", "3.88", "prasmul", "education"],
  skill: ["tech", "stack", "tools", "python", "database", "skills"],
  keahlian: ["skill", "tech", "stack", "tools"],
  proyek: ["project", "projects", "cacnet", "sibi", "rag", "siaga", "payroll"],
  sertifikat: ["certificate", "certificates", "training", "pelatihan", "ibm", "dqlab", "deeplearning"],
  pelatihan: ["certificate", "training", "ibm", "dqlab", "deeplearning"],
  prestasi: ["award", "winner", "gold", "iais", "felsi", "leadership"],
  organisasi: ["organization", "siso", "perspective", "jessup", "science", "coordinator"],
  kontak: ["contact", "email", "linkedin", "github", "location"],
  siapa: ["profile", "aprio", "engineer", "summary", "about"],
};

function buildPortfolioKnowledgeBase(): PortfolioRagChunk[] {
  const chunks: PortfolioRagChunk[] = [];

  chunks.push({
    chunkId: "CV-PROFILE",
    source: "CV // Profile & Contact",
    category: "PROFILE",
    text: `${profileData.fullName} is an ${profileData.role.en} based in ${profileData.location}. B.Eng. Artificial Intelligence & Robotics graduate from Universitas Prasetiya Mulya (GPA 3.88/4.00). Contact: ${profileData.email}, LinkedIn: ${profileData.linkedinUrl}, GitHub: ${profileData.githubUrl}. Languages: ${languageSkills.map((l) => `${l.name.en} (${l.level.en})`).join(", ")}. Soft skills: ${softSkills.map((s) => s.en).join(", ")}.`,
  });

  marqueeTracks.forEach((track) => {
    chunks.push({
      chunkId: `STACK-${track.id.toUpperCase()}`,
      source: `Tech Stack // ${track.label.en}`,
      category: "SKILLS",
      text: `Aprio's verified ${track.label.en} tech stack includes: ${track.items.map((i) => i.name).join(", ")}.`,
    });
  });

  timelineEntries.forEach((entry) => {
    const prefix = entry.isMainSpine
      ? entry.branch === "education"
        ? "EDU"
        : "WORK"
      : "ORG";
    chunks.push({
      chunkId: `${prefix}-${entry.id.toUpperCase()}`,
      source: `${entry.organization} (${entry.period})`,
      category: entry.branch.toUpperCase(),
      text: `${entry.organization} — ${entry.role.en} (${entry.period}${entry.location ? `, ${entry.location}` : ""}). ${entry.bullets.map((b) => b.en).join(" ")}`,
    });
  });

  projectArchiveItems.forEach((proj) => {
    chunks.push({
      chunkId: `PROJ-${proj.fileCode}`,
      source: `Project // ${proj.title.en}`,
      category: "PROJECT",
      text: `${proj.title.en} (${proj.fileCode}${proj.confidential ? ", Confidential NDA" : ""}). ${proj.summary.en} Stack: ${proj.techStack.join(", ")}. Highlights: ${proj.highlights.map((h) => h.en).join(" ")}`,
    });
  });

  certificateRecords.forEach((cert, idx) => {
    chunks.push({
      chunkId: `CERT-0${idx + 1}`,
      source: `Certificate // ${cert.issuer} (${cert.date})`,
      category: "CERTIFICATE",
      text: `${cert.title} by ${cert.issuer} (${cert.date}, ${cert.category}). ${cert.summary.en}`,
    });
  });

  return chunks;
}

const KNOWLEDGE_BASE = buildPortfolioKnowledgeBase();

function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9.+-\s]/g, " ")
    .split(/\s+/)
    .filter((w) => w.length > 1);
}

function expandQueryTokens(rawTokens: string[]): string[] {
  const expanded = new Set<string>(rawTokens);
  rawTokens.forEach((t) => {
    const syns = BILINGUAL_SYNONYMS[t];
    if (syns) syns.forEach((s) => expanded.add(s));
  });
  return Array.from(expanded);
}

export function getKnowledgeBaseStats() {
  return {
    totalChunks: KNOWLEDGE_BASE.length,
    categories: ["PROFILE", "SKILLS", "EDUCATION", "WORK", "PROJECTS", "CERTIFICATES"],
  };
}

export function retrievePortfolioChunks(
  query: string,
  topK = 4,
): { chunks: RetrievedChunk[]; totalChunks: number; retrievalMs: number } {
  const t0 = performance.now();
  const baseTokens = tokenize(query);
  const queryTokens = expandQueryTokens(baseTokens);

  const scored: RetrievedChunk[] = KNOWLEDGE_BASE.map((chunk) => {
    const hay = `${chunk.chunkId} ${chunk.source} ${chunk.category} ${chunk.text}`.toLowerCase();
    const chunkTokens = new Set(tokenize(hay));

    let hits = 0;
    for (const qt of queryTokens) {
      if (chunkTokens.has(qt)) {
        hits += baseTokens.includes(qt) ? 1.35 : 0.75;
      } else if (qt.length >= 4 && hay.includes(qt)) {
        hits += 0.55;
      }
    }

    const norm = Math.max(1.5, Math.sqrt(queryTokens.length) * 1.4);
    const score = Math.min(0.99, hits / norm);
    return { ...chunk, score: Number(score.toFixed(3)) };
  })
    .sort((a, b) => b.score - a.score)
    .slice(0, topK);

  const retrievalMs = Math.max(0.8, Number((performance.now() - t0).toFixed(1)));
  return { chunks: scored, totalChunks: KNOWLEDGE_BASE.length, retrievalMs };
}

export function buildExtractiveFallbackAnswer(
  chunks: RetrievedChunk[],
  locale: "en" | "id",
): string {
  const relevant = chunks.filter((c) => c.score >= 0.15).slice(0, 2);
  if (relevant.length === 0) {
    return locale === "id"
      ? "Informasi tersebut tidak ditemukan di CV atau arsip portfolio Aprio. Coba tanyakan tentang pengalaman magang, skripsi CACNet, tech stack, proyek, atau sertifikatnya."
      : "That detail was not found in Aprio's indexed CV or portfolio archive. Try asking about his internships, CACNet thesis, tech stack, projects, or certifications.";
  }

  const joined = relevant.map((c) => `[${c.chunkId}] ${c.text}`).join(" ");
  return locale === "id"
    ? `Ringkasan dari arsip terindeks (mode ekstraktif lokal): ${joined}`
    : `Grounded summary from indexed archive (local extractive mode): ${joined}`;
}
