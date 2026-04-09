"use client";

import { useState, useRef, useCallback } from "react";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import TextArea from "@/components/TextArea";
import PurposeChips from "@/components/PurposeChips";
import ConvertButton from "@/components/ConvertButton";
import ToneCard from "@/components/ToneCard";
import RemainingCount from "@/components/RemainingCount";
import ErrorMessage from "@/components/ErrorMessage";
import Mascot from "@/components/Mascot";
import ShareButton from "@/components/ShareButton";
import PaywallModal from "@/components/PaywallModal";
import LoadingOverlay from "@/components/LoadingOverlay";
import { useConvert } from "@/hooks/useConvert";
import { TONE_IDS, MAX_TEXT_LENGTH, type PurposeId } from "@/lib/constants";

export default function Home() {
  const [text, setText] = useState("");
  const [purpose, setPurpose] = useState<PurposeId | null>(null);
  const [mascotState, setMascotState] = useState<"idle" | "loading" | "complete">("idle");
  const [showPaywall, setShowPaywall] = useState(false);
  const [showOverlay, setShowOverlay] = useState(false);
  const [agreed, setAgreed] = useState(false);
  const outputRef = useRef<HTMLDivElement>(null);

  const { results, remaining, isLoading, error, convert } = useConvert();

  const canSubmit =
    text.trim().length > 0 &&
    text.length <= MAX_TEXT_LENGTH &&
    purpose !== null &&
    agreed &&
    !isLoading;

  const handleConvert = useCallback(async () => {
    if (!purpose || !canSubmit) return;

    // ローディング開始 → オーバーレイ表示
    setMascotState("loading");
    setShowOverlay(true);

    const result = await convert(text, purpose);

    // 完了 → デーモンに変化（1.5秒見せる）
    setMascotState("complete");

    await new Promise((resolve) => setTimeout(resolve, 1500));

    // オーバーレイを閉じてidleに戻す
    setShowOverlay(false);
    setMascotState("idle");

    // 残り0回でペイウォール表示
    if (result && result.remaining === 0) {
      setTimeout(() => setShowPaywall(true), 1000);
    }

    // 出力エリアにスムーズスクロール
    setTimeout(() => {
      outputRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 300);
  }, [text, purpose, canSubmit, convert]);

  return (
    <div className="min-h-screen flex flex-col bg-bg-primary">
      <Header mascotState={mascotState} />

      <main className="flex-1 w-full max-w-[720px] mx-auto px-4 md:px-6 py-8">
        {/* 説明テキスト */}
        <p className="text-text-secondary text-center mb-8 text-[16px] leading-[1.75]">
          感情をそのまま入力。AIがプロのビジネスメールに変換します。
        </p>

        {/* Input Block */}
        <div className="space-y-4">
          {/* テキスト入力 */}
          <TextArea value={text} onChange={setText} disabled={isLoading} />

          {/* 目的選択 */}
          <div className="space-y-2">
            <label className="text-[14px] font-medium text-text-secondary leading-[1.6]">
              目的を選択
            </label>
            <PurposeChips
              selected={purpose}
              onSelect={setPurpose}
              disabled={isLoading}
            />
          </div>

          {/* 同意チェックボックス */}
          <label className="flex items-start gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={agreed}
              onChange={(e) => setAgreed(e.target.checked)}
              className="mt-0.5 w-4 h-4 rounded border-border-default accent-accent-primary"
              disabled={isLoading}
            />
            <span className="text-[13px] text-text-muted leading-[1.6]">
              入力内容がOpenAI APIに送信されることに同意します。
              <Link
                href="/privacy-policy"
                className="text-accent-primary hover:underline ml-1"
                target="_blank"
              >
                プライバシーポリシー
              </Link>
              ・
              <Link
                href="/terms-of-service"
                className="text-accent-primary hover:underline"
                target="_blank"
              >
                利用規約
              </Link>
            </span>
          </label>

          {/* 変換ボタン + マスコット */}
          <div className="flex justify-center pt-4">
            <div className="flex items-center gap-4">
              <ConvertButton
                onClick={handleConvert}
                isLoading={isLoading}
                disabled={!canSubmit}
              />
              <Mascot state={mascotState} size={72} />
            </div>
          </div>
        </div>

        {/* エラー表示 */}
        {error && (
          <div className="mt-6">
            <ErrorMessage message={error} />
          </div>
        )}

        {/* Output Block */}
        {results && (
          <div ref={outputRef} className="mt-8 space-y-4">
            {TONE_IDS.map((tone, index) => (
              <ToneCard
                key={tone}
                tone={tone}
                result={results[tone]}
                index={index}
              />
            ))}

            {/* Xシェア + 残り回数 */}
            <div className="flex flex-col items-center gap-3 pt-4">
              <ShareButton inputText={text} />
              <RemainingCount remaining={remaining} />
            </div>
          </div>
        )}
      </main>

      <Footer />

      {/* ローディングオーバーレイ（マスコット変化演出） */}
      <LoadingOverlay isVisible={showOverlay} mascotState={mascotState} />

      {/* ペイウォールモーダル */}
      <PaywallModal isOpen={showPaywall} onClose={() => setShowPaywall(false)} />
    </div>
  );
}
