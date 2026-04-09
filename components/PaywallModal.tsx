"use client";

import { motion, AnimatePresence } from "framer-motion";

interface PaywallModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function PaywallModal({ isOpen, onClose }: PaywallModalProps) {
  const handleCtaClick = () => {
    // CTAクリック率計測（MVP: console.log。将来的にGA4等に送信）
    if (typeof window !== "undefined") {
      console.log("[PaywallCTA] clicked");
      try {
        const count = Number(localStorage.getItem("paywall_cta_clicks") || "0");
        localStorage.setItem("paywall_cta_clicks", String(count + 1));
      } catch {
        // localStorage 使用不可時は無視
      }
    }
    // MVP段階では決済画面には遷移しない
    alert("有料プランは近日公開予定です。ご関心いただきありがとうございます！");
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* オーバーレイ */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-black/50 z-40"
            onClick={onClose}
          />

          {/* モーダル */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
          >
            <div className="bg-bg-surface border border-border-default rounded-[16px] shadow-lg max-w-[400px] w-full p-8 text-center">
              {/* タイトル */}
              <h2 className="text-[20px] font-semibold text-text-primary leading-[1.4] mb-2">
                本日の無料回数を使い切りました
              </h2>

              <p className="text-[14px] text-text-secondary leading-[1.6] mb-6">
                有料プランなら回数無制限で、いつでもビジネスメールに変換できます。
              </p>

              {/* 価格 */}
              <div className="bg-bg-elevated rounded-[12px] p-4 mb-6">
                <p className="text-[12px] text-text-muted mb-1">プロプラン</p>
                <p className="text-[28px] font-bold text-accent-primary leading-[1.2]">
                  ¥980
                  <span className="text-[14px] font-normal text-text-secondary">/月</span>
                </p>
                <p className="text-[12px] text-text-muted mt-1">回数無制限・優先サポート</p>
              </div>

              {/* CTAボタン */}
              <button
                onClick={handleCtaClick}
                className="
                  w-full py-3 min-h-[48px]
                  rounded-[12px]
                  bg-accent-primary text-white dark:text-[#0F172A]
                  text-[16px] font-semibold
                  transition-all duration-200 ease-out
                  hover:bg-accent-hover hover:scale-[1.02]
                  active:scale-[0.98]
                  focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary
                  mb-3
                "
              >
                有料プランに登録する
              </button>

              {/* 閉じるリンク */}
              <button
                onClick={onClose}
                className="text-[14px] text-text-muted hover:text-text-secondary transition-colors"
              >
                明日また無料で使う
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
