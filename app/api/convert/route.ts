/**
 * POST /api/convert — 感情テキストをビジネスメールに変換
 *
 * リクエスト:  { text: string, purpose: string }
 * レスポンス:  { results: { soft, standard, firm }, remaining: number }
 * エラー:     429 (RATE_LIMIT_EXCEEDED), 400 (VALIDATION_ERROR), 500 (CONVERSION_FAILED)
 */

import { NextRequest, NextResponse } from "next/server";
import { callOpenAI } from "@/lib/openai";
import { SYSTEM_PROMPT, buildUserPrompt } from "@/lib/prompts";
import { checkRateLimit } from "@/lib/rate-limit";
import {
  PURPOSE_IDS,
  MAX_TEXT_LENGTH,
  ERROR_CODES,
  type PurposeId,
} from "@/lib/constants";

// ---------------------------------------------------------------------------
// ヘルパー
// ---------------------------------------------------------------------------

/** クライアントIPアドレスを取得 */
function getClientIP(req: NextRequest): string {
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) {
    // x-forwarded-for は "client, proxy1, proxy2" 形式の場合がある
    return forwarded.split(",")[0].trim();
  }

  const realIp = req.headers.get("x-real-ip");
  if (realIp) {
    return realIp.trim();
  }

  return "unknown";
}

/** エラーレスポンスを生成 */
function errorResponse(
  code: string,
  message: string,
  status: number
): NextResponse {
  return NextResponse.json({ error: code, message }, { status });
}

// ---------------------------------------------------------------------------
// リクエストボディの型
// ---------------------------------------------------------------------------

interface ConvertRequestBody {
  text?: unknown;
  purpose?: unknown;
}

// ---------------------------------------------------------------------------
// POST ハンドラ
// ---------------------------------------------------------------------------

export async function POST(req: NextRequest) {
  try {
    // -----------------------------------------------------------------------
    // 1. リクエストボディのパース
    // -----------------------------------------------------------------------
    let body: ConvertRequestBody;
    try {
      body = await req.json();
    } catch {
      return errorResponse(
        ERROR_CODES.VALIDATION_ERROR,
        "リクエストボディのJSONが不正です。",
        400
      );
    }

    const { text, purpose } = body;

    // -----------------------------------------------------------------------
    // 2. バリデーション
    // -----------------------------------------------------------------------

    // text: 必須、文字列、空白のみ拒否、上限チェック
    if (typeof text !== "string" || text.trim().length === 0) {
      return errorResponse(
        ERROR_CODES.VALIDATION_ERROR,
        "テキストを入力してください。",
        400
      );
    }

    if (text.length > MAX_TEXT_LENGTH) {
      return errorResponse(
        ERROR_CODES.VALIDATION_ERROR,
        `テキストは${MAX_TEXT_LENGTH}文字以内で入力してください。`,
        400
      );
    }

    // purpose: 必須、有効な目的IDか
    if (
      typeof purpose !== "string" ||
      !PURPOSE_IDS.includes(purpose as PurposeId)
    ) {
      return errorResponse(
        ERROR_CODES.VALIDATION_ERROR,
        "有効な目的を選択してください。",
        400
      );
    }

    const validPurpose = purpose as PurposeId;

    // -----------------------------------------------------------------------
    // 3. レートリミットチェック
    // -----------------------------------------------------------------------
    const ip = getClientIP(req);
    const rateLimitResult = checkRateLimit(ip);

    if (!rateLimitResult.allowed) {
      return errorResponse(
        ERROR_CODES.RATE_LIMIT_EXCEEDED,
        "本日の無料回数を使い切りました。明日またご利用ください。",
        429
      );
    }

    // -----------------------------------------------------------------------
    // 4. OpenAI API 呼び出し（リトライ付き）
    // -----------------------------------------------------------------------
    const userPrompt = buildUserPrompt(text.trim(), validPurpose);
    const results = await callOpenAI(SYSTEM_PROMPT, userPrompt);

    // -----------------------------------------------------------------------
    // 5. 成功レスポンス
    // -----------------------------------------------------------------------
    return NextResponse.json({
      results,
      remaining: rateLimitResult.remaining,
    });
  } catch (error) {
    console.error("[/api/convert] エラー:", error);

    return errorResponse(
      ERROR_CODES.CONVERSION_FAILED,
      "変換中にエラーが発生しました。しばらく経ってからお試しください。",
      500
    );
  }
}
