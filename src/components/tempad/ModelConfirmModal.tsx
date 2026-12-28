"use client";

import { Download, ShieldCheck, X } from "lucide-react";
import { usePortfolioPreferences } from "@/context/PortfolioPreferencesContext";
import { useBodyScrollLock } from "@/lib/hooks/useBodyScrollLock";

interface ModelConfirmModalProps {
  open: boolean;
  modelName: string;
  fileName: string;
  sizeLabel: string;
  onConfirm: () => void;
  onCancel: () => void;
}

export function ModelConfirmModal({
  open,
  modelName,
  fileName,
  sizeLabel,
  onConfirm,
  onCancel,
}: ModelConfirmModalProps) {
  const { locale } = usePortfolioPreferences();
  useBodyScrollLock(open);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="model-confirm-title"
      data-testid="model-confirm-modal"
      className="fixed inset-0 z-[60] flex items-center justify-center bg-black/80 p-4 backdrop-blur-xs"
      onClick={onCancel}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md rounded-sm border-2 border-[#EE7D26] bg-[#14100C] p-5 shadow-2xl"
      >
        <div className="flex items-start justify-between gap-3 border-b border-[#3A2D22] pb-3">
          <div>
            <p className="font-mono text-[10px] tracking-[0.18em] text-[#EE7D26]">
              AI LAB // MODEL DOWNLOAD GATE
            </p>
            <h3
              id="model-confirm-title"
              className="mt-1 font-display text-2xl tracking-wide text-[#F3EAD9]"
            >
              {modelName}
            </h3>
          </div>
          <button
            type="button"
            onClick={onCancel}
            aria-label="Cancel model download"
            className="flex h-8 w-8 items-center justify-center rounded-sm border border-[#3A2D22] text-[#B3A38E] hover:border-[#EE7D26] hover:text-[#F3EAD9]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-4 space-y-3 text-xs leading-relaxed text-[#B3A38E]">
          <div className="flex items-center justify-between rounded-xs border border-[#3A2D22] bg-[#1C1611] px-3 py-2 font-mono text-[11px]">
            <span className="truncate text-[#F3EAD9]">{fileName}</span>
            <span className="shrink-0 font-bold text-[#F3A01E]">{sizeLabel}</span>
          </div>

          <p>
            {locale === "id"
              ? "Model AI ini akan diunduh ke cache browser kamu satu kali saja untuk menjalankan inferensi secara lokal."
              : "This AI model will download once to your browser cache to run live inference locally on your device."}
          </p>

          <div className="flex items-start gap-2 rounded-xs border border-[#34D399]/30 bg-[#1C1611] p-2.5 font-mono text-[11px] text-[#34D399]">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            <span>
              {locale === "id"
                ? "100% lokal di browser. Foto dan kamera tidak pernah dikirim ke server mana pun."
                : "100% client-side. Uploaded images and webcam frames never leave your browser."}
            </span>
          </div>
        </div>

        <div className="mt-5 flex items-center justify-end gap-2">
          <button
            type="button"
            onClick={onCancel}
            data-testid="model-confirm-cancel"
            className="min-h-9 rounded-sm border border-[#3A2D22] bg-[#1C1611] px-4 font-mono text-xs text-[#B3A38E] hover:border-[#EE7D26] hover:text-[#F3EAD9]"
          >
            {locale === "id" ? "Batal" : "Cancel"}
          </button>
          <button
            type="button"
            onClick={onConfirm}
            data-testid="model-confirm-accept"
            className="inline-flex min-h-9 items-center gap-1.5 rounded-sm bg-[#EE7D26] px-4 font-mono text-xs font-bold tracking-wider text-[#14100C] hover:bg-[#F3A01E]"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{locale === "id" ? "Unduh & Jalankan" : "Download & Run"}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
