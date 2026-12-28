export interface RagDocument {
  id: string;
  title: string;
  source: string;
  content: string;
}

export interface RagChunkResult {
  chunkId: string;
  docTitle: string;
  text: string;
  score: number;
  tokens: number;
}

export interface RagSimulationResult {
  query: string;
  totalChunks: number;
  embeddingDim: number;
  retrievalMs: number;
  topChunks: RagChunkResult[];
  answer: string;
}

export const RAG_SAMPLE_DOCS: RagDocument[] = [
  {
    id: "doc-cacnet",
    title: "Lightweight CACNet Edge Research",
    source: "thesis_cacnet_2026.md",
    content:
      "Modified CACNet replaces the heavy VGG-16 backbone with six lightweight CNN architectures: MobileNetV2, MobileNetV3-Small, ShuffleNetV2, EfficientNet-B0, GhostNet, and RepViT. Models were benchmarked across KU-PCP, FCDB, FLMS, and PICD-8 Core datasets in FP32, FP16, and INT8 formats. MobileNetV2 TFLite FP16 achieved the best balance of composition IoU accuracy, compact 20.6 MB size, low latency, and stable Android CPU/GPU/NNAPI deployment.",
  },
  {
    id: "doc-rag",
    title: "Local RAG Platform Architecture",
    source: "local_rag_platform.md",
    content:
      "The Local RAG Platform runs 100% offline using Docker, FastAPI, Qdrant vector database, and Ollama. Incoming PDF, Markdown, and TXT documents pass through paragraph-aware chunking with overlap before generating 768-dimensional embeddings via nomic-embed-text. At query time, Qdrant performs cosine similarity retrieval and feeds top-K grounded chunks into Qwen3:4B to prevent hallucinations and cite exact source passages.",
  },
  {
    id: "doc-enterprise",
    title: "Enterprise AI & RPA Automation",
    source: "enterprise_automation_brief.md",
    content:
      "Enterprise payroll validation combines deterministic business rule checks (Gate 1) with Gemini LLM semantic anomaly detection (Gate 2) on top of FastAPI, Next.js, and PostgreSQL. Operational monitoring dashboards pair Apache ECharts with automated Google Sheets ingestion, executive AI summaries, and UiPath RPA hooks to eliminate repetitive manual reconciliation.",
  },
];

export const RAG_SAMPLE_QUERIES = [
  "How does Local RAG prevent hallucinations?",
  "Which CACNet backbone performed best for edge deployment?",
  "How does the 2-gate enterprise payroll validation work?",
];

function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, " ")
    .split(/\s+/)
    .filter((w) => w.length > 2);
}

function buildChunks(docs: RagDocument[]): {
  chunkId: string;
  docTitle: string;
  text: string;
  tokens: string[];
}[] {
  const chunks: {
    chunkId: string;
    docTitle: string;
    text: string;
    tokens: string[];
  }[] = [];

  docs.forEach((doc, dIdx) => {
    const sentences = doc.content
      .split(/(?<=[.!?])\s+/)
      .map((s) => s.trim())
      .filter(Boolean);

    for (let i = 0; i < sentences.length; i += 2) {
      const text = sentences.slice(i, i + 2).join(" ");
      chunks.push({
        chunkId: `C${dIdx + 1}-${Math.floor(i / 2) + 1}`,
        docTitle: doc.title,
        text,
        tokens: tokenize(text),
      });
    }
  });

  return chunks;
}

export function runRagSimulation(
  query: string,
  customNote = "",
): RagSimulationResult {
  const start = performance.now();
  const docs = customNote.trim()
    ? [
        ...RAG_SAMPLE_DOCS,
        {
          id: "doc-custom",
          title: "User Uploaded Note",
          source: "user_input.txt",
          content: customNote.trim(),
        },
      ]
    : RAG_SAMPLE_DOCS;

  const chunks = buildChunks(docs);
  const queryTokens = tokenize(query);
  const querySet = new Set(queryTokens);

  const scored: RagChunkResult[] = chunks
    .map((chunk) => {
      const chunkSet = new Set(chunk.tokens);
      let overlap = 0;
      querySet.forEach((t) => {
        if (chunkSet.has(t)) overlap += 1;
        else if (chunk.tokens.some((ct) => ct.includes(t) || t.includes(ct))) {
          overlap += 0.55;
        }
      });
      const denom = Math.max(
        1,
        Math.sqrt(querySet.size) * Math.sqrt(Math.max(4, chunkSet.size * 0.4)),
      );
      const raw = Math.min(0.98, overlap / denom);
      return {
        chunkId: chunk.chunkId,
        docTitle: chunk.docTitle,
        text: chunk.text,
        score: Number(raw.toFixed(3)),
        tokens: chunk.tokens.length,
      };
    })
    .sort((a, b) => b.score - a.score);

  const topChunks = scored.slice(0, 3);
  const best = topChunks[0];
  const second = topChunks[1];

  const answer =
    !best || best.score < 0.12
      ? "No high-confidence passage matched this query in the indexed Qdrant collection. Try asking about CACNet, Local RAG, or enterprise automation."
      : second && second.score >= 0.25
        ? `Based on retrieved evidence [${best.chunkId}] (${best.docTitle}): ${best.text} Supporting context [${second.chunkId}]: ${second.text}`
        : `Grounded answer from [${best.chunkId}] (${best.docTitle}): ${best.text}`;

  const retrievalMs = Math.max(1.2, Number((performance.now() - start).toFixed(1)));

  return {
    query,
    totalChunks: chunks.length,
    embeddingDim: 768,
    retrievalMs,
    topChunks,
    answer,
  };
}
