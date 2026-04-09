/**
 * オブラートAI — IPベースレートリミット
 *
 * インメモリ（Map）でIPアドレスごとの利用回数を管理。
 * 1日5回上限。日付が変わったらリセット。
 *
 * 注意: Vercel Serverless Functions はステートレスのため、
 * インスタンス再起動でリセットされる。MVP段階では許容する。
 * 将来的に Upstash Redis 等の導入を検討。
 */

import { DAILY_RATE_LIMIT } from "./constants";

// ---------------------------------------------------------------------------
// 内部データ構造
// ---------------------------------------------------------------------------

interface RateLimitEntry {
  /** 利用回数 */
  count: number;
  /** この記録が対象とする日付 (YYYY-MM-DD) */
  date: string;
}

/** IPアドレス → 利用状況 のマッピング */
const rateLimitMap = new Map<string, RateLimitEntry>();

// ---------------------------------------------------------------------------
// ヘルパー
// ---------------------------------------------------------------------------

/** 現在の日付を YYYY-MM-DD 形式で返す（JST） */
function getTodayString(): string {
  return new Date().toLocaleDateString("ja-JP", {
    timeZone: "Asia/Tokyo",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).replace(/\//g, "-");
}

// ---------------------------------------------------------------------------
// パブリック API
// ---------------------------------------------------------------------------

export interface RateLimitResult {
  /** リクエストが許可されたか */
  allowed: boolean;
  /** 残り回数（0以上） */
  remaining: number;
}

/**
 * 指定IPの利用回数をチェックし、許可されていれば回数を消費して残数を返す。
 *
 * @param ip - クライアントのIPアドレス
 * @returns 許可状況と残り回数
 */
export function checkRateLimit(ip: string): RateLimitResult {
  const today = getTodayString();
  const entry = rateLimitMap.get(ip);

  // 新しい日付 or 初回 → リセット
  if (!entry || entry.date !== today) {
    rateLimitMap.set(ip, { count: 1, date: today });
    return { allowed: true, remaining: DAILY_RATE_LIMIT - 1 };
  }

  // 上限到達
  if (entry.count >= DAILY_RATE_LIMIT) {
    return { allowed: false, remaining: 0 };
  }

  // 回数消費
  entry.count += 1;
  return { allowed: true, remaining: DAILY_RATE_LIMIT - entry.count };
}

/**
 * 指定IPの残り回数を取得する（回数を消費しない）。
 *
 * @param ip - クライアントのIPアドレス
 * @returns 残り回数
 */
export function getRemaining(ip: string): number {
  const today = getTodayString();
  const entry = rateLimitMap.get(ip);

  if (!entry || entry.date !== today) {
    return DAILY_RATE_LIMIT;
  }

  return Math.max(0, DAILY_RATE_LIMIT - entry.count);
}
