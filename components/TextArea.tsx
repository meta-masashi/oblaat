"use client";

import { MAX_TEXT_LENGTH } from "@/lib/constants";

interface TextAreaProps {
  value: string;
  onChange: (value: string) => void;
  disabled?: boolean;
}

export default function TextArea({
  value,
  onChange,
  disabled = false,
}: TextAreaProps) {
  const count = value.length;
  const isOver = count > MAX_TEXT_LENGTH;

  return (
    <div className="relative">
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        disabled={disabled}
        placeholder="納期遅れてるのに追加要求とかマジでふざけんな..."
        rows={5}
        className={`
          w-full min-h-[100px] md:min-h-[120px]
          p-4 rounded-[12px] border
          bg-bg-surface text-text-primary
          placeholder:text-text-muted
          text-[16px] leading-[1.75]
          resize-y
          transition-all duration-200
          disabled:opacity-60 disabled:cursor-not-allowed
          focus:outline-none focus:border-accent-primary focus:shadow-[var(--shadow-focus)]
          ${isOver ? "border-error" : "border-border-default"}
        `}
        aria-label="感情テキスト入力"
        aria-describedby="char-count"
        maxLength={MAX_TEXT_LENGTH + 100}
      />
      <span
        id="char-count"
        className={`
          absolute bottom-3 right-3
          text-[12px] leading-[1.5] tracking-[0.02em]
          ${isOver ? "text-error font-medium" : "text-text-muted"}
        `}
        aria-live="polite"
      >
        {count}/{MAX_TEXT_LENGTH}
      </span>
    </div>
  );
}
