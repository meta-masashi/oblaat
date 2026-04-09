/**
 * オブラートAI — 定数定義
 *
 * 目的プリセット・トーン定義・レートリミット設定等の
 * アプリケーション全体で共有する定数。
 */

// ---------------------------------------------------------------------------
// 目的（Purpose）プリセット
// ---------------------------------------------------------------------------

export const PURPOSE_IDS = [
  "decline",
  "apology",
  "reminder",
  "negotiate",
  "report",
  "other",
] as const;

export type PurposeId = (typeof PURPOSE_IDS)[number];

export const PURPOSE_LABELS: Record<PurposeId, string> = {
  decline: "断り・辞退",
  apology: "謝罪・お詫び",
  reminder: "督促・催促",
  negotiate: "交渉・相談",
  report: "報告・共有",
  other: "その他",
};

export const PURPOSE_DESCRIPTIONS: Record<PurposeId, string> = {
  decline: "案件や要求を丁寧に断る",
  apology: "遅延や不備を謝罪する",
  reminder: "支払いや返信を促す",
  negotiate: "単価や条件を交渉する",
  report: "進捗や問題を報告する",
  other: "自由記述",
};

// ---------------------------------------------------------------------------
// トーン（Tone）定義
// ---------------------------------------------------------------------------

export const TONE_IDS = ["soft", "standard", "firm"] as const;

export type ToneId = (typeof TONE_IDS)[number];

export const TONE_LABELS: Record<ToneId, string> = {
  soft: "やわらかめ",
  standard: "ビジネス標準",
  firm: "しっかりめ",
};

export const TONE_DESCRIPTIONS: Record<ToneId, string> = {
  soft: "最大限配慮した丁寧表現。関係維持優先",
  standard: "一般的なビジネスメールの敬語レベル",
  firm: "毅然としつつ礼儀は保つ。主張を明確に",
};

// ---------------------------------------------------------------------------
// レートリミット設定
// ---------------------------------------------------------------------------

/** 1日あたりの無料変換回数上限 */
export const DAILY_RATE_LIMIT = 5;

// ---------------------------------------------------------------------------
// 入力バリデーション
// ---------------------------------------------------------------------------

/** テキスト入力の最大文字数 */
export const MAX_TEXT_LENGTH = 2000;

// ---------------------------------------------------------------------------
// OpenAI API 設定
// ---------------------------------------------------------------------------

/** 使用するモデル */
export const OPENAI_MODEL = "gpt-4o-mini" as const;

/** JSONパース失敗時の最大リトライ回数 */
export const MAX_RETRIES = 3;

// ---------------------------------------------------------------------------
// エラーコード
// ---------------------------------------------------------------------------

export const ERROR_CODES = {
  RATE_LIMIT_EXCEEDED: "RATE_LIMIT_EXCEEDED",
  VALIDATION_ERROR: "VALIDATION_ERROR",
  CONVERSION_FAILED: "CONVERSION_FAILED",
} as const;

export type ErrorCode = (typeof ERROR_CODES)[keyof typeof ERROR_CODES];
