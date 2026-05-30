"use client";

import { useState } from "react";
import { useStreaming } from "@/hooks/use-streaming";
import { StreamingOutput } from "@/components/shared/streaming-output";
import { cn } from "@/lib/utils";
import type { BlogRequest } from "@/lib/types";

const TONE_OPTIONS: { value: BlogRequest["tone"]; label: string }[] = [
  { value: "casual", label: "カジュアル" },
  { value: "professional", label: "プロフェッショナル" },
  { value: "academic", label: "学術的" },
];

const LENGTH_OPTIONS: { value: BlogRequest["length"]; label: string; sub: string }[] = [
  { value: "short", label: "短め", sub: "300–500字" },
  { value: "medium", label: "普通", sub: "800–1200字" },
  { value: "long", label: "長め", sub: "1500–2000字" },
];

export default function BlogPage() {
  const { output, isLoading, error, generate } = useStreaming();
  const [topic, setTopic] = useState("");
  const [tone, setTone] = useState<BlogRequest["tone"]>("professional");
  const [length, setLength] = useState<BlogRequest["length"]>("medium");

  const handleGenerate = () => {
    if (!topic.trim() || isLoading) return;
    generate("/api/blog", { topic, tone, length } satisfies BlogRequest);
  };

  return (
    <div className="flex flex-col max-w-6xl mx-auto">
      <header className="mb-10">
        <div className="text-[8px] tracking-[0.4em] uppercase text-[#C73E1D] mb-4 font-mono">
          Tool 01 — Blog Generation
        </div>
        <h1
          className="text-[42px] font-semibold text-[#1B2B47] leading-tight tracking-wide"
          style={{ fontFamily: "var(--font-shippori-mincho)" }}
        >
          ブログ記事生成
        </h1>
        <p className="text-[11px] text-[#A8B0BF] mt-2.5 tracking-[0.05em]">
          トピックを入力すると、AIが高品質な記事を自動で執筆します
        </p>
        <div className="mt-6 h-px bg-[#DDD9D1]" />
      </header>

      <div className="grid grid-cols-[5fr_7fr] gap-12">
        {/* ── Form ── */}
        <div className="space-y-9">
          <div>
            <label className="block text-[8px] tracking-[0.35em] uppercase text-[#A8B0BF] mb-3 font-mono">
              トピック
            </label>
            <input
              className="w-full bg-transparent border-b border-[#DDD9D1] text-[#1B2B47] placeholder:text-[#C8CCD0] pb-3 text-[13px] font-light focus:outline-none focus:border-[#C73E1D] transition-colors duration-200"
              placeholder="例：AIが変える未来の働き方"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              onKeyDown={(e) => { if (e.key === "Enter") handleGenerate(); }}
            />
          </div>

          <div>
            <label className="block text-[8px] tracking-[0.35em] uppercase text-[#A8B0BF] mb-3 font-mono">
              トーン
            </label>
            <div className="flex flex-wrap gap-2">
              {TONE_OPTIONS.map(({ value, label }) => (
                <button
                  key={value}
                  onClick={() => setTone(value)}
                  className={cn(
                    "px-3.5 py-2 text-[11px] border transition-all duration-150 tracking-wide",
                    tone === value
                      ? "border-[#C73E1D] text-[#C73E1D] bg-[#C73E1D]/5"
                      : "border-[#DDD9D1] text-[#A8B0BF] hover:border-[#B4BCCA] hover:text-[#697B96]"
                  )}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-[8px] tracking-[0.35em] uppercase text-[#A8B0BF] mb-3 font-mono">
              記事の長さ
            </label>
            <div className="grid grid-cols-3 gap-2">
              {LENGTH_OPTIONS.map(({ value, label, sub }) => (
                <button
                  key={value}
                  onClick={() => setLength(value)}
                  className={cn(
                    "py-3 text-center border transition-all duration-150",
                    length === value
                      ? "border-[#C73E1D] bg-[#C73E1D]/5"
                      : "border-[#DDD9D1] hover:border-[#B4BCCA]"
                  )}
                >
                  <div className={cn(
                    "text-[11px] transition-colors",
                    length === value ? "text-[#C73E1D]" : "text-[#A8B0BF]"
                  )}>
                    {label}
                  </div>
                  <div className="text-[9px] text-[#C8CCD0] mt-0.5 font-mono">{sub}</div>
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={handleGenerate}
            disabled={isLoading || !topic.trim()}
            className={cn(
              "w-full py-3.5 text-[10px] tracking-[0.35em] uppercase font-mono transition-all duration-200",
              isLoading || !topic.trim()
                ? "bg-[#EDE9E2] text-[#C8CCD0] cursor-not-allowed"
                : "bg-[#C73E1D] text-white hover:bg-[#D4502A] active:bg-[#B83518]"
            )}
          >
            {isLoading ? "生成中 ..." : "記事を生成する"}
          </button>
        </div>

        <StreamingOutput
          output={output}
          isLoading={isLoading}
          error={error}
          placeholder="トピックを入力して「記事を生成する」をクリック"
        />
      </div>
    </div>
  );
}
