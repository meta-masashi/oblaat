"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "@/hooks/useTheme";

export default function ThemeToggle() {
  const { theme, toggleTheme, mounted } = useTheme();

  // SSR時は空のプレースホルダーを表示（ハイドレーション不一致防止）
  if (!mounted) {
    return (
      <div className="w-11 h-11 flex items-center justify-center rounded-[8px]" />
    );
  }

  return (
    <button
      onClick={toggleTheme}
      className="w-11 h-11 flex items-center justify-center rounded-[8px] cursor-pointer hover:bg-bg-elevated transition-colors duration-200"
      aria-label={theme === "dark" ? "ライトモードに切替" : "ダークモードに切替"}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={theme}
          initial={{ rotate: -90, opacity: 0 }}
          animate={{ rotate: 0, opacity: 1 }}
          exit={{ rotate: 90, opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="text-xl inline-block"
        >
          {theme === "dark" ? "\u{1F319}" : "\u{2600}\u{FE0F}"}
        </motion.span>
      </AnimatePresence>
    </button>
  );
}
