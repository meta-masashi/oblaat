/**
 * オブラートAI — OpenAI API クライアント
 *
 * GPT-4o-mini を使用してテキスト変換を行う。
 * 環境変数 OPENAI_API_KEY を使用（サーバーサイドのみ）。
 */

import OpenAI from "openai";
import { OPENAI_MODEL, MAX_RETRIES } from "./constants";

// ---------------------------------------------------------------------------
// シングルトン OpenAI クライアント
// ---------------------------------------------------------------------------

let client: OpenAI | null = null;

function getClient(): OpenAI {
  if (!client) {
    const apiKey = process.env.OPENAI_API_KEY;
    if (!apiKey) {
      throw new Error(
        "OPENAI_API_KEY が設定されていません。.env.local を確認してください。"
      );
    }
    client = new OpenAI({ apiKey });
  }
  return client;
}

// ---------------------------------------------------------------------------
// 変換結果の型
// ---------------------------------------------------------------------------

export interface ToneResult {
  subject: string;
  body: string;
}

export interface ConversionResult {
  soft: ToneResult;
  standard: ToneResult;
  firm: ToneResult;
}

// ---------------------------------------------------------------------------
// GPT-4o-mini 呼び出し（指数バックオフ付きリトライ）
// ---------------------------------------------------------------------------

/**
 * OpenAI API を呼び出し、JSON形式の変換結果を返す。
 * JSONパース失敗時は最大 MAX_RETRIES 回リトライする（指数バックオフ）。
 *
 * @param systemPrompt - システムプロンプト
 * @param userPrompt - ユーザープロンプト
 * @returns パース済みの ConversionResult
 * @throws JSONパースが全リトライで失敗した場合
 */
export async function callOpenAI(
  systemPrompt: string,
  userPrompt: string
): Promise<ConversionResult> {
  const openai = getClient();

  for (let attempt = 1; attempt <= MAX_RETRIES; attempt++) {
    try {
      const completion = await openai.chat.completions.create({
        model: OPENAI_MODEL,
        response_format: { type: "json_object" },
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: userPrompt },
        ],
        temperature: 0.7,
        max_tokens: 4096,
      });

      const content = completion.choices[0]?.message?.content;
      if (!content) {
        throw new Error("OpenAI API からの応答が空です");
      }

      const parsed = JSON.parse(content) as ConversionResult;

      // 出力バリデーション: 必須フィールドの存在チェック
      if (
        !parsed.soft?.subject ||
        !parsed.soft?.body ||
        !parsed.standard?.subject ||
        !parsed.standard?.body ||
        !parsed.firm?.subject ||
        !parsed.firm?.body
      ) {
        throw new Error("応答のJSON構造が不正です: 必須フィールドが欠落しています");
      }

      return parsed;
    } catch (error) {
      console.error(
        `[OpenAI] 試行 ${attempt}/${MAX_RETRIES} 失敗:`,
        error instanceof Error ? error.message : error
      );

      if (attempt === MAX_RETRIES) {
        throw new Error(
          `OpenAI API の呼び出しが ${MAX_RETRIES} 回全て失敗しました`
        );
      }

      // 指数バックオフ: 1秒, 2秒, 4秒...
      await new Promise((resolve) =>
        setTimeout(resolve, Math.pow(2, attempt - 1) * 1000)
      );
    }
  }

  // TypeScript の型安全性のため（到達しない）
  throw new Error("OpenAI API 呼び出しが全て失敗しました");
}
