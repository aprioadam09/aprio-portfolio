"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import type { RetrievedChunk } from "@/lib/ai/portfolioRagIndex";
import type { Locale } from "@/types/portfolio";

export type TemPadAppId = "ai-lab" | "terminal" | "files" | "dossier" | "config";

export type AiLabDemoId = "cacnet" | "sibi" | "rag" | "pacman" | "socket";

export interface RagApiResponse {
  answer: string;
  naturalAnswer?: string;
  mode: "gemini-rag" | "extractive-fallback";
  model: string;
  totalChunks: number;
  retrievalMs: number;
  generationMs: number;
  chunks: RetrievedChunk[];
}

export interface RagChatTurn {
  id: string;
  question: string;
  response: RagApiResponse;
}

interface TemPadContextValue {
  isOpen: boolean;
  isFullscreen: boolean;
  activeApp: TemPadAppId;
  activeDemo: AiLabDemoId;
  ragHistory: RagChatTurn[];
  ragPendingQuestion: string | null;
  ragLoading: boolean;
  ragError: string | null;
  pendingTerminalCommand: string | null;
  openTemPad: (
    app?: TemPadAppId,
    demo?: AiLabDemoId,
    terminalCommand?: string,
  ) => void;
  consumeTerminalCommand: () => void;
  closeTemPad: () => void;
  toggleTemPad: () => void;
  toggleFullscreen: () => void;
  setActiveApp: (app: TemPadAppId) => void;
  setActiveDemo: (demo: AiLabDemoId) => void;
  submitRagQuery: (question: string, locale: Locale) => Promise<void>;
  cancelRagQuery: () => void;
  clearRagHistory: () => void;
}

const TemPadContext = createContext<TemPadContextValue | null>(null);

export function TemPadProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [activeApp, setActiveApp] = useState<TemPadAppId>("dossier");
  const [activeDemo, setActiveDemo] = useState<AiLabDemoId>("cacnet");
  const [pendingTerminalCommand, setPendingTerminalCommand] = useState<
    string | null
  >(null);

  const [ragHistory, setRagHistory] = useState<RagChatTurn[]>([]);
  const [ragPendingQuestion, setRagPendingQuestion] = useState<string | null>(
    null,
  );
  const [ragLoading, setRagLoading] = useState(false);
  const [ragError, setRagError] = useState<string | null>(null);

  const ragAbortRef = useRef<AbortController | null>(null);
  const ragRequestIdRef = useRef(0);

  const cancelRagQuery = useCallback(() => {
    ragRequestIdRef.current += 1;
    if (ragAbortRef.current) {
      ragAbortRef.current.abort();
      ragAbortRef.current = null;
    }
    setRagLoading(false);
    setRagPendingQuestion(null);
  }, []);

  const submitRagQuery = useCallback(
    async (rawQuestion: string, locale: Locale) => {
      const q = rawQuestion.trim();
      if (!q) return;

      // Cancel any prior in-flight RAG fetch to guarantee strict response ordering
      if (ragAbortRef.current) {
        ragAbortRef.current.abort();
      }
      const controller = new AbortController();
      ragAbortRef.current = controller;
      const requestId = ++ragRequestIdRef.current;

      setRagLoading(true);
      setRagError(null);
      setRagPendingQuestion(q);

      try {
        const res = await fetch("/api/rag-chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ query: q, locale }),
          signal: controller.signal,
        });
        if (!res.ok) throw new Error("RAG endpoint returned an error.");
        const data = (await res.json()) as RagApiResponse;
        if (requestId !== ragRequestIdRef.current) return;

        setRagHistory((prev) => [
          ...prev,
          { id: `${Date.now()}-${requestId}`, question: q, response: data },
        ]);
      } catch (err) {
        if (requestId !== ragRequestIdRef.current) return;
        if (err instanceof DOMException && err.name === "AbortError") return;
        setRagError(
          err instanceof Error
            ? err.message
            : "Failed to reach RAG retrieval service.",
        );
      } finally {
        if (requestId === ragRequestIdRef.current) {
          ragAbortRef.current = null;
          setRagLoading(false);
          setRagPendingQuestion(null);
        }
      }
    },
    [],
  );

  const clearRagHistory = useCallback(() => {
    cancelRagQuery();
    setRagHistory([]);
    setRagError(null);
  }, [cancelRagQuery]);

  useEffect(() => {
    return () => {
      if (ragAbortRef.current) {
        ragAbortRef.current.abort();
      }
    };
  }, []);

  const openTemPad = useCallback(
    (app?: TemPadAppId, demo?: AiLabDemoId, terminalCommand?: string) => {
      if (app) setActiveApp(app);
      if (demo) setActiveDemo(demo);
      if (terminalCommand) setPendingTerminalCommand(terminalCommand);
      setIsOpen(true);
    },
    [],
  );

  const consumeTerminalCommand = useCallback(() => {
    setPendingTerminalCommand(null);
  }, []);

  const closeTemPad = useCallback(() => {
    // Abort any in-flight RAG background request when closing TemPad completely
    cancelRagQuery();
    setIsOpen(false);
    setIsFullscreen(false);
  }, [cancelRagQuery]);

  const toggleTemPad = useCallback(() => {
    setIsOpen((prev) => {
      if (prev) cancelRagQuery();
      return !prev;
    });
  }, [cancelRagQuery]);

  const toggleFullscreen = useCallback(() => {
    setIsFullscreen((prev) => !prev);
  }, []);

  const value = useMemo(
    () => ({
      isOpen,
      isFullscreen,
      activeApp,
      activeDemo,
      ragHistory,
      ragPendingQuestion,
      ragLoading,
      ragError,
      pendingTerminalCommand,
      openTemPad,
      consumeTerminalCommand,
      closeTemPad,
      toggleTemPad,
      toggleFullscreen,
      setActiveApp,
      setActiveDemo,
      submitRagQuery,
      cancelRagQuery,
      clearRagHistory,
    }),
    [
      isOpen,
      isFullscreen,
      activeApp,
      activeDemo,
      ragHistory,
      ragPendingQuestion,
      ragLoading,
      ragError,
      pendingTerminalCommand,
      openTemPad,
      consumeTerminalCommand,
      closeTemPad,
      toggleTemPad,
      toggleFullscreen,
      submitRagQuery,
      cancelRagQuery,
      clearRagHistory,
    ],
  );

  return (
    <TemPadContext.Provider value={value}>{children}</TemPadContext.Provider>
  );
}

export function useTemPad() {
  const ctx = useContext(TemPadContext);
  if (!ctx) {
    throw new Error("useTemPad must be used within TemPadProvider");
  }
  return ctx;
}
