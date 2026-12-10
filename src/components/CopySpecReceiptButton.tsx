"use client";

import { useState } from "react";

interface CopySpecReceiptButtonProps {
  receiptText: string;
  label?: string;
  copiedLabel?: string;
  surface?: "dark" | "light";
}

export default function CopySpecReceiptButton({
  receiptText,
  label = "Copy 5-Line Spec Receipt",
  copiedLabel = "Spec Receipt Copied",
  surface = "dark",
}: CopySpecReceiptButtonProps) {
  const [copied, setCopied] = useState(false);

  if (!receiptText) return null;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(receiptText);
      setCopied(true);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = receiptText;
      textarea.setAttribute("readonly", "true");
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.appendChild(textarea);
      document.body.removeChild(textarea);
      setCopied(true);
    }
    window.setTimeout(() => {
      setCopied(false);
    }, 2600);
  };

  const baseStyles =
    surface === "light"
      ? copied
        ? "bg-alpine text-chalk border-alpine"
        : "bg-stone-card hover:bg-chalk text-ink border-ink/25 hover:border-signal-ink"
      : copied
        ? "bg-alpine text-chalk border-alpine-bright"
        : "bg-basalt hover:bg-basalt-mid text-chalk border-white/20 hover:border-champagne";

  return (
    <button
      type="button"
      onClick={handleCopy}
      title="Copy verified 5-line plain-text spec summary with source citation"
      className={`inline-flex items-center gap-2 px-4 py-3 text-xs font-display font-bold tracking-[0.15em] uppercase border rounded-sm transition-colors cursor-pointer ${baseStyles}`}
    >
      {copied ? (
        <svg
          aria-hidden="true"
          viewBox="0 0 20 20"
          fill="currentColor"
          className="w-3.5 h-3.5 shrink-0"
        >
          <path
            fillRule="evenodd"
            d="M16.704 4.153a.75.75 0 0 1 .143 1.052l-8 10.5a.75.75 0 0 1-1.127.075l-4.5-4.5a.75.75 0 0 1 1.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 0 1 1.05-.143Z"
            clipRule="evenodd"
          />
        </svg>
      ) : (
        <svg
          aria-hidden="true"
          viewBox="0 0 20 20"
          fill="currentColor"
          className="w-3.5 h-3.5 shrink-0 text-signal"
        >
          <path d="M7 3.5A1.5 1.5 0 0 1 8.5 2h3.879a1.5 1.5 0 0 1 1.06.44l3.122 3.12A1.5 1.5 0 0 1 17 6.622V12.5a1.5 1.5 0 0 1-1.5 1.5h-1v-3.379a3 3 0 0 0-.879-2.121L10.5 5.379A3 3 0 0 0 8.379 4.5H7v-1Z" />
          <path d="M4.5 6A1.5 1.5 0 0 0 3 7.5v9A1.5 1.5 0 0 0 4.5 18h7a1.5 1.5 0 0 0 1.5-1.5v-5.879a1.5 1.5 0 0 0-.44-1.06L9.44 6.439A1.5 1.5 0 0 0 8.378 6H4.5Z" />
        </svg>
      )}
      <span>{copied ? `${copiedLabel} ✓` : label}</span>
    </button>
  );
}
