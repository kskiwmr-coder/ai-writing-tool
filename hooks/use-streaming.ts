"use client";

import { useState, useCallback } from "react";

interface UseStreamingReturn {
  output: string;
  isLoading: boolean;
  error: string | null;
  generate: (endpoint: string, body: unknown) => Promise<void>;
  reset: () => void;
}

export function useStreaming(): UseStreamingReturn {
  const [output, setOutput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const reset = useCallback(() => {
    setOutput("");
    setError(null);
  }, []);

  const generate = useCallback(async (endpoint: string, body: unknown) => {
    setIsLoading(true);
    setOutput("");
    setError(null);

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(errorText || `エラーが発生しました (${response.status})`);
      }

      const reader = response.body!.getReader();
      const decoder = new TextDecoder();

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        setOutput((prev) => prev + decoder.decode(value, { stream: true }));
      }
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "予期しないエラーが発生しました"
      );
    } finally {
      setIsLoading(false);
    }
  }, []);

  return { output, isLoading, error, generate, reset };
}
