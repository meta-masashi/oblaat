interface RemainingCountProps {
  remaining: number | null;
}

export default function RemainingCount({ remaining }: RemainingCountProps) {
  if (remaining === null) return null;

  return (
    <p className="text-center text-[12px] leading-[1.5] tracking-[0.02em] text-text-muted">
      本日の残り回数: <span className="font-semibold text-text-secondary">{remaining}</span> 回
    </p>
  );
}
