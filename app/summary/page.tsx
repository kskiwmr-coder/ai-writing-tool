"use client";

import { useState } from "react";
import { useStreaming } from "@/hooks/use-streaming";
import { StreamingOutput } from "@/components/shared/streaming-output";
import { cn } from "@/lib/utils";
import type { SummaryRequest } from "@/lib/types";

const FORMAT_OPTIONS: { value: SummaryRequest["format"]; label: string; sub: string }[] = [
  { value: "bullets", label: "箇条書き", sub: "ポイント整理" },
  { value: "paragraph", label: "段落形式", sub: "流れるような文章" },
];

export default function SummaryPage() {
  const { output, isLoading, error, generate } = useStreaming();
  const [text, setText] = useState("");
  const [format, setFormat] = useState<SummaryRequest["format"]>("bullets");

  const handleGenerate = () => {
    if (!text.trim() || isLoading) return;
    generate("/api/summary", { text, format } satisfies SummaryRequest);
  };

  return (
    <div className="flex flex-col max-w-6xl mx-auto">
      <header className="mb-10">
        <div className="text-[8px] tracking-[0.4em] uppercase text-[#C73E1D] mb-4 font-mono">
          Tool 03 — Summarization
        </div>
        <h1
          className="text-[42px] font-semibold text-[#1B2B47] leading-tight tracking-wide"
          style={{ fontFamily: "var(--font-shippori-mincho)" }}
        >
          記事要約
        </h1>
        <p className="text-[11px] text-[#A8B0BF] mt-2.5 tracking-[0.05em]">
          長い文章を貼り付けると、AIが要点を的確にまとめます
        </p>
        <div className="mt-6 h-px bg-[#DDD9D1]" />
      </header>

      <div className="grid grid-cols-[5fr_7fr] gap-12">
        <div className="space-y-9">
          <div>
            <div className="flex items-baseline justify-between mb-3">
              <label className="text-[8px] tracking-[0.35em] uppercase text-[#A8B0BF] font-mono">
                要約する文章
              </label>
              {text && (
                <span className="text-[8px] font-mono text-[#A8B0BF]">
                  {text.length.toLocaleString()} 文字
                </span>
              )}
            </div>
            <textarea
              className="w-full bg-transparent border border-[#DDD9D1] text-[#1B2B47] placeholder:text-[#C8CCD0] p-3 text-[12px] font-light focus:outline-none focus:border-[#C73E1D] transition-colors duration-200 resize-none"
              placeholder="ここに要約したい文章を貼り付けてください..."
              value={text}
              onChange={(e) => setText(e.target.value)}
              rows={12}
            />
          </div>

          <div>
            <label className="block text-[8px] tracking-[0.35em] uppercase text-[#A8B0BF] mb-3 font-mono">
              出力形式
            </label>
            <div className="grid grid-cols-2 gap-2">
              {FORMAT_OPTIONS.map(({ value, label, sub }) => (
                <button
                  key={value}
                  onClick={() => setFormat(value)}
                  className={cn(
                    "py-3.5 text-center border transition-all duration-150",
                    format === value
                      ? "border-[#C73E1D] bg-[#C73E1D]/5"
                      : "border-[#DDD9D1] hover:border-[#B4BCCA]"
                  )}
                >
                  <div className={cn(
                    "text-[11px] transition-colors",
                    format === value ? "text-[#C73E1D]" : "text-[#A8B0BF]"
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
            disabled={isLoading || !text.trim()}
            className={cn(
              "w-full py-3.5 text-[10px] tracking-[0.35em] uppercase font-mono transition-all duration-200",
              isLoading || !text.trim()
                ? "bg-[#EDE9E2] text-[#C8CCD0] cursor-not-allowed"
                : "bg-[#C73E1D] text-white hover:bg-[#D4502A] active:bg-[#B83518]"
            )}
          >
            {isLoading ? "要約中 ..." : "要約する"}
          </button>
        </div>

        <StreamingOutput
          output={output}
          isLoading={isLoading}
          error={error}
          placeholder="文章を貼り付けて「要約する」をクリック"
        />
      </div>
    </div>
  );
}
