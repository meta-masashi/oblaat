"use client";

import { PURPOSE_IDS, PURPOSE_LABELS, type PurposeId } from "@/lib/constants";

const PURPOSE_ICONS: Record<PurposeId, string> = {
  decline: "\u{1F64F}",
  apology: "\u{1F647}",
  reminder: "\u{23F0}",
  negotiate: "\u{1F91D}",
  report: "\u{1F4CB}",
  other: "\u{270F}\u{FE0F}",
};

interface PurposeChipsProps {
  selected: PurposeId | null;
  onSelect: (id: PurposeId) => void;
  disabled?: boolean;
}

export default function PurposeChips({
  selected,
  onSelect,
  disabled = false,
}: PurposeChipsProps) {
  return (
    <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="メールの目的を選択">
      {PURPOSE_IDS.map((id) => {
        const isSelected = selected === id;
        return (
          <button
            key={id}
            type="button"
            role="radio"
            aria-checked={isSelected}
            disabled={disabled}
            onClick={() => onSelect(id)}
            className={`
              inline-flex items-center gap-1.5
              px-5 py-2.5 min-h-[44px]
              rounded-full border text-[14px]
              transition-all duration-150 ease-out
              focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary
              disabled:opacity-50 disabled:cursor-not-allowed
              ${
                isSelected
                  ? "bg-accent-subtle border-accent-primary text-accent-primary font-semibold"
                  : "bg-bg-surface border-border-default text-text-secondary font-medium hover:bg-bg-elevated"
              }
              w-[calc(50%-4px)] sm:w-auto justify-center sm:justify-start
            `}
          >
            <span aria-hidden="true">{PURPOSE_ICONS[id]}</span>
            <span>{PURPOSE_LABELS[id]}</span>
          </button>
        );
      })}
    </div>
  );
}
