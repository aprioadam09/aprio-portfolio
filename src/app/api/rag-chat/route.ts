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
      return NextResponse.json({
        answer: buildExtractiveFallbackAnswer(chunks, locale),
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
      "You are the official RAG portfolio assistant for Aprio Adam Triansyah.",
      "Answer strictly using ONLY the retrieved context chunks provided below.",
      "Reply naturally in the same language as the user's question (Indonesian or English).",
      "Cite supporting chunk IDs inline like [WORK-INFOMEDIA-INTERN] or [PROJ-FILE-01].",
      "Keep answers concise (2 to 4 clear sentences or short bullet points), factual, and helpful for recruiters.",
      "Never invent facts, client names, or numbers not present in the context, and strictly respect NDA for Infomedia projects.",
      "If the answer is not in the retrieved chunks, say so clearly and suggest what they can ask about Aprio.",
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

    return NextResponse.json({
      answer: buildExtractiveFallbackAnswer(chunks, locale),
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
