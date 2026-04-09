"use client";

import { useState, useCallback } from "react";
import { motion } from "framer-motion";
import { TONE_LABELS, type ToneId } from "@/lib/constants";

interface ToneResult {
  subject: string;
  body: string;
}

interface ToneCardProps {
  tone: ToneId;
  result: ToneResult;
  index: number;
}

const TONE_COLORS: Record<ToneId, string> = {
  soft: "bg-tone-soft",
  standard: "bg-tone-standard",
  firm: "bg-tone-firm",
};

const TONE_TEXT_COLORS: Record<ToneId, string> = {
  soft: "text-tone-soft",
  standard: "text-tone-standard",
  firm: "text-tone-firm",
};

export default function ToneCard({ tone, result, index }: ToneCardProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = useCallback(async () => {
    const text = `件名: ${result.subject}\n\n${result.body}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // フォールバック: テキストエリアを使ったコピー
      const textarea = document.createElement("textarea");
      textarea.value = text;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    }
  }, [result]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.1, ease: "easeOut" }}
      className="relative bg-bg-surface border border-border-default rounded-[12px] overflow-hidden shadow-[var(--shadow-card)]"
    >
      {/* カラーバー */}
      <div className={`h-[3px] ${TONE_COLORS[tone]}`} />

      <div className="p-5">
        {/* ヘッダー: トーンラベル + コピーボタン */}
        <div className="flex items-center justify-between mb-3">
          <h3
            className={`text-[16px] font-semibold leading-[1.5] ${TONE_TEXT_COLORS[tone]}`}
          >
            {TONE_LABELS[tone]}
          </h3>
          <button
            onClick={handleCopy}
            className={`
              w-11 h-11 flex items-center justify-center
              rounded-[8px] border text-[14px]
              transition-all duration-200
              focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary
              ${
                copied
                  ? "border-tone-soft text-tone-soft"
                  : "border-border-default text-text-secondary hover:bg-bg-elevated"
              }
            `}
            aria-label={`${TONE_LABELS[tone]}の文面をコピー`}
          >
            {copied ? (
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polyline points="20 6 9 17 4 12" />
              </svg>
            ) : (
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
                <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
              </svg>
            )}
          </button>
        </div>

        {/* 件名 */}
        <p className="text-[16px] font-semibold leading-[1.75] text-text-primary mb-2">
          件名: {result.subject}
        </p>

        {/* 本文 */}
        <p className="text-[16px] font-normal leading-[1.75] text-text-primary whitespace-pre-wrap">
          {result.body}
        </p>
      </div>
    </motion.div>
  );
}
