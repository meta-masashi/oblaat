"use client";

import Mascot from "./Mascot";
import ThemeToggle from "./ThemeToggle";

interface HeaderProps {
  mascotState?: "idle" | "loading" | "complete";
}

export default function Header({ mascotState = "idle" }: HeaderProps) {
  return (
    <header className="h-16 flex items-center justify-between px-4 md:px-6 border-b border-border-default bg-bg-primary">
      <div className="flex items-center gap-3">
        <Mascot state={mascotState} size={36} className="md:w-12 md:h-12" />
        <h1 className="text-[22px] md:text-[28px] font-semibold tracking-[-0.02em] text-text-primary">
          オブラートAI
        </h1>
      </div>
      <ThemeToggle />
    </header>
  );
}
