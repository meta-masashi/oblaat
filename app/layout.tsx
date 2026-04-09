import type { Metadata, Viewport } from "next";
import { Noto_Sans_JP, Inter } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
import "./globals.css";

const notoSansJP = Noto_Sans_JP({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
  variable: "--font-noto-sans-jp",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_BASE_URL || "https://oblaat-ai.vercel.app"),
  title: "オブラートAI — 感情をプロのビジネスメールに変換",
  description:
    "怒りや焦りをそのまま入力するだけ。AIが3トーンのプロフェッショナルなビジネスメール文面に即時変換します。フリーランスエンジニアのための言い換えツール。",
  keywords: [
    "ビジネスメール",
    "敬語変換",
    "フリーランス",
    "メール作成",
    "AI",
    "オブラートAI",
  ],
  authors: [{ name: "HACHI.inc" }],
  openGraph: {
    title: "オブラートAI — 感情をプロのビジネスメールに変換",
    description:
      "怒りや焦りをそのまま入力するだけ。AIが3トーンのプロフェッショナルなビジネスメール文面に即時変換します。",
    type: "website",
    locale: "ja_JP",
    siteName: "オブラートAI",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "オブラートAI — 感情をプロのビジネスメールに変換",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "オブラートAI — 感情をプロのビジネスメールに変換",
    description:
      "怒りや焦りをそのまま入力するだけ。AIが3トーンのビジネスメール文面に変換。",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F8FAFC" },
    { media: "(prefers-color-scheme: dark)", color: "#0F172A" },
  ],
};

/**
 * ダークモード初期化スクリプト
 * - LocalStorageの保存値を優先
 * - 保存値がなければOS設定(prefers-color-scheme)に従う
 * - FOUCを防ぐため、<head>内で即時実行
 */
const themeInitScript = `
(function() {
  try {
    var theme = localStorage.getItem('theme');
    if (theme === 'dark' || (!theme && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  } catch(e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ja"
      className={`${notoSansJP.variable} ${inter.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
