import Link from "next/link";

export default function Footer() {
  return (
    <footer className="py-6 text-center text-[12px] leading-[1.5] tracking-[0.02em] text-text-muted border-t border-border-default">
      <p>入力データはサーバーに保存されません</p>
      <p className="mt-2 flex items-center justify-center gap-3">
        <Link
          href="/privacy-policy"
          className="hover:text-text-secondary transition-colors underline"
        >
          プライバシーポリシー
        </Link>
        <span aria-hidden="true">|</span>
        <Link
          href="/terms-of-service"
          className="hover:text-text-secondary transition-colors underline"
        >
          利用規約
        </Link>
      </p>
      <p className="mt-1">&copy; 2026 HACHI.inc</p>
    </footer>
  );
}
