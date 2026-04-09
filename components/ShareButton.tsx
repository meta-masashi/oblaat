"use client";

interface ShareButtonProps {
  inputText: string;
}

export default function ShareButton({ inputText }: ShareButtonProps) {
  const handleShare = () => {
    const preview = inputText.slice(0, 15) + (inputText.length > 15 ? "…" : "");
    const shareText = `『${preview}』をビジネス語に翻訳して窮地を脱した！ #オブラートAI`;
    const url = typeof window !== "undefined" ? window.location.origin : "";
    const intentUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(url)}`;
    window.open(intentUrl, "_blank", "noopener,noreferrer,width=550,height=420");
  };

  return (
    <button
      onClick={handleShare}
      className="
        flex items-center justify-center gap-2
        px-6 py-2.5 min-h-[44px]
        rounded-[9999px]
        bg-[#1DA1F2] text-white
        text-[14px] font-semibold
        transition-all duration-200 ease-out
        hover:bg-[#1a8cd8] hover:scale-[1.02]
        active:scale-[0.98]
        focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1DA1F2] focus-visible:ring-offset-2
      "
      aria-label="Xでシェア"
    >
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
      <span>Xでシェア</span>
    </button>
  );
}
