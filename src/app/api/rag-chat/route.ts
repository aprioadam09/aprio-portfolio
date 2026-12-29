import { NextResponse } from "next/server";
import { GoogleGenAI } from "@google/genai";
import {
  buildExtractiveFallbackAnswer,
  retrievePortfolioChunks,
} from "@/lib/ai/portfolioRagIndex";

const GEMINI_MODEL = "gemini-helium";
const GEMINI_TIMEOUT_MS = 12_000;

function withTimeout<T>(promise: Promise<T>, ms: number): Promise<T> {
  return new Promise<T>((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error("Gemini request timed out")), ms);
    promise.then(
      (value) => {
        clearTimeout(timer);
        resolve(value);
      },
      (err) => {
        clearTimeout(timer);
        reject(err);
      },
    );
  });
}

function stripTechnicalCitations(text: string): string {
  return text
    .replace(/\s*\[[A-Z0-9_-]+\]/g, "")
    .replace(/\s{2,}/g, " ")
    .replace(/\s+([.,!?;:])/g, "$1")
    .trim();
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      query?: unknown;
      locale?: unknown;
    };

    const query = typeof body.query === "string" ? body.query.trim() : "";
    const locale: "en" | "id" = body.locale === "id" ? "id" : "en";

    if (!query || query.length > 500) {
      return NextResponse.json(
        { error: "Query must be between 1 and 500 characters." },
        { status: 400 },
      );
    }

    const { chunks, totalChunks, retrievalMs } = retrievePortfolioChunks(
      query,
      4,
    );

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey || request.signal.aborted) {
      const rawFallback = buildExtractiveFallbackAnswer(chunks, locale);
      return NextResponse.json({
        answer: rawFallback,
        naturalAnswer: stripTechnicalCitations(
          rawFallback.replace(
            /^(Ringkasan dari arsip terindeks \(mode ekstraktif lokal\):|Grounded summary from indexed archive \(local extractive mode\):)\s*/i,
            "",
          ),
        ),
        mode: "extractive-fallback",
        model: "local-extractive",
        totalChunks,
        retrievalMs,
        generationMs: 0,
        chunks,
      });
    }

    const contextBlock = chunks
      .map((c) => `[${c.chunkId}] (${c.source})\n${c.text}`)
      .join("\n\n");

    const systemInstruction = [
      "You are the official portfolio assistant for Aprio Adam Triansyah.",
      "Answer strictly using ONLY the retrieved context chunks provided below.",
      "Reply in warm, natural, clear everyday language matching the user's language (natural Indonesian or natural English).",
      "Write naturally for human recruiters without technical database jargon, and place supporting chunk IDs cleanly at the end of relevant sentences like [WORK-INFOMEDIA-INTERN].",
      "Keep answers concise (2 to 4 clear sentences or short bullet points), factual, and helpful.",
      "Never invent facts, client names, or numbers not present in the context, and strictly respect NDA for Infomedia projects.",
      "If the answer is not in the retrieved chunks, politely say so and suggest asking about Aprio's experience, projects, skills, or education.",
    ].join(" ");

    const tGen0 = performance.now();
    try {
      const client = new GoogleGenAI({ apiKey });
      const interaction = await withTimeout(
        client.interactions.create({
          model: GEMINI_MODEL,
          store: false,
          system_instruction: systemInstruction,
          input: `Retrieved Context:\n${contextBlock}\n\nUser Question:\n${query}`,
        }),
        GEMINI_TIMEOUT_MS,
      );

      const generationMs = Math.round(performance.now() - tGen0);
      const text = interaction.output_text?.trim();

      if (text) {
        return NextResponse.json({
          answer: text,
          naturalAnswer: stripTechnicalCitations(text),
          mode: "gemini-rag",
          model: GEMINI_MODEL,
          totalChunks,
          retrievalMs,
          generationMs,
          chunks,
        });
      }
    } catch {
      // Graceful fallback if Gemini API quota/network/timeout triggers
    }

    const rawFallback = buildExtractiveFallbackAnswer(chunks, locale);
    return NextResponse.json({
      answer: rawFallback,
      naturalAnswer: stripTechnicalCitations(
        rawFallback.replace(
          /^(Ringkasan dari arsip terindeks \(mode ekstraktif lokal\):|Grounded summary from indexed archive \(local extractive mode\):)\s*/i,
          "",
        ),
      ),
      mode: "extractive-fallback",
      model: "local-extractive",
      totalChunks,
      retrievalMs,
      generationMs: 0,
      chunks,
    });
  } catch {
    return NextResponse.json(
      { error: "Invalid RAG request payload." },
      { status: 400 },
    );
  }
}
