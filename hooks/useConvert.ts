"use client";

import { useState, useCallback } from "react";
import type { PurposeId, ToneId } from "@/lib/constants";

interface ToneResult {
  subject: string;
  body: string;
}

type ConvertResults = Record<ToneId, ToneResult>;

interface ConvertResponse {
  results: ConvertResults;
  remaining: number;
}

interface ConvertErrorResponse {
  error: string;
  message: string;
}

interface UseConvertReturn {
  results: ConvertResults | null;
  remaining: number | null;
  isLoading: boolean;
  error: string | null;
  convert: (text: string, purpose: PurposeId) => Promise<{ remaining: number } | null>;
}

export function useConvert(): UseConvertReturn {
  const [results, setResults] = useState<ConvertResults | null>(null);
  const [remaining, setRemaining] = useState<number | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const convert = useCallback(async (text: string, purpose: PurposeId): Promise<{ remaining: number } | null> => {
    setIsLoading(true);
    setError(null);
    setResults(null);

    try {
      const response = await fetch("/api/convert", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text, purpose }),
      });

      if (!response.ok) {
        const errorData: ConvertErrorResponse = await response.json();

        if (response.status === 429) {
          setError("本日の無料回数を使い切りました。明日またご利用ください。");
        } else if (response.status === 400) {
          setError(errorData.message || "入力内容を確認してください。");
        } else {
          setError(
            errorData.message ||
              "変換中にエラーが発生しました。しばらく経ってからお試しください。"
          );
        }
        return null;
      }

      const data: ConvertResponse = await response.json();
      setResults(data.results);
      setRemaining(data.remaining);
      return { remaining: data.remaining };
    } catch {
      setError("通信エラーが発生しました。ネットワーク接続を確認してください。");
      return null;
    } finally {
      setIsLoading(false);
    }
  }, []);

  return { results, remaining, isLoading, error, convert };
}
