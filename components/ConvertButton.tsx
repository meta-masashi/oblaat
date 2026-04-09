"use client";

import Mascot from "./Mascot";

interface ConvertButtonProps {
  onClick: () => void;
  isLoading: boolean;
  disabled: boolean;
}

export default function ConvertButton({
  onClick,
  isLoading,
  disabled,
}: ConvertButtonProps) {
  return (
    <button
      onClick={onClick}
      disabled={disabled || isLoading}
      className={`
        flex items-center justify-center gap-3
        w-full sm:w-auto sm:min-w-[240px]
        px-8 py-3 min-h-[48px]
        rounded-[12px]
        bg-accent-primary text-white
        dark:text-[#0F172A]
        text-[16px] font-semibold
        transition-all duration-200 ease-out
        hover:bg-accent-hover hover:scale-[1.02]
        active:scale-[0.98]
        disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100
        focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary focus-visible:ring-offset-2
      `}
    >
      {isLoading ? (
        <>
          <Mascot state="loading" size={24} />
          <span>変換中...</span>
        </>
      ) : (
        <span>オブラートに包む</span>
      )}
    </button>
  );
}
