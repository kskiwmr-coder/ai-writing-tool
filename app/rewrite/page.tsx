"use client";

import { useState } from "react";
import { useStreaming } from "@/hooks/use-streaming";
import { StreamingOutput } from "@/components/shared/streaming-output";
import { cn } from "@/lib/utils";
import type { RewriteRequest } from "@/lib/types";

const PRESETS = [
  "より丁寧な敬語に直してください",
  "より簡潔にしてください",
  "カジュアルな文体に直してください",
  "箇条書きに整理してください",
  "誤字・表現を修正してください",
];

export default function RewritePage() {
  const { output, isLoading, error, generate } = useStreaming();
  const [originalText, setOriginalText] = useState("");
  const [instructions, setInstructions] = useState("");

  const handleGenerate = () => {
    if (!originalText.trim() || !instructions.trim() || isLoading) return;
    generate("/api/rewrite", { originalText, instructions } satisfies RewriteRequest);
  };

  return (
    <div className="flex flex-col max-w-6xl mx-auto">
      <header className="mb-10">
        <div className="text-[8px] tracking-[0.4em] uppercase text-[#C73E1D] mb-4 font-mono">
          Tool 04 — Rewriting
        </div>
        <h1
          className="text-[42px] font-semibold text-[#1B2B47] leading-tight tracking-wide"
          style={{ fontFamily: "var(--font-shippori-mincho)" }}
        >
          文章改善
        </h1>
        <p className="text-[11px] text-[#A8B0BF] mt-2.5 tracking-[0.05em]">
          文章と改善の指示を入力すると、AIがリライトします
        </p>
        <div className="mt-6 h-px bg-[#DDD9D1]" />
      </header>

      <div className="grid grid-cols-[5fr_7fr] gap-12">
        <div className="space-y-9">
          <div>
            <label className="block text-[8px] tracking-[0.35em] uppercase text-[#A8B0BF] mb-3 font-mono">
              改善する文章
            </label>
            <textarea
              className="w-full bg-transparent border border-[#DDD9D1] text-[#1B2B47] placeholder:text-[#C8CCD0] p-3 text-[12px] font-light focus:outline-none focus:border-[#C73E1D] transition-colors duration-200 resize-none"
              placeholder="ここに改善したい文章を入力してください..."
              value={originalText}
              onChange={(e) => setOriginalText(e.target.value)}
              rows={8}
            />
          </div>

          <div>
            <label className="block text-[8px] tracking-[0.35em] uppercase text-[#A8B0BF] mb-3 font-mono">
              改善の指示
            </label>
            <input
              className="w-full bg-transparent border-b border-[#DDD9D1] text-[#1B2B47] placeholder:text-[#C8CCD0] pb-3 text-[13px] font-light focus:outline-none focus:border-[#C73E1D] transition-colors duration-200"
              placeholder="例：より丁寧な敬語に直してください"
              value={instructions}
              onChange={(e) => setInstructions(e.target.value)}
              onKeyDown={(e) => { if (e.key === "Enter") handleGenerate(); }}
            />
            <div className="flex flex-wrap gap-1.5 mt-3">
              {PRESETS.map((preset) => (
                <button
                  key={preset}
                  onClick={() => setInstructions(preset)}
                  className={cn(
                    "px-2.5 py-1 text-[9px] border transition-all duration-150 font-mono",
                    instructions === preset
                      ? "border-[#C73E1D] text-[#C73E1D] bg-[#C73E1D]/5"
                      : "border-[#DDD9D1] text-[#A8B0BF] hover:border-[#B4BCCA] hover:text-[#697B96]"
                  )}
                >
                  {preset}
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={handleGenerate}
            disabled={isLoading || !originalText.trim() || !instructions.trim()}
            className={cn(
              "w-full py-3.5 text-[10px] tracking-[0.35em] uppercase font-mono transition-all duration-200",
              isLoading || !originalText.trim() || !instructions.trim()
                ? "bg-[#EDE9E2] text-[#C8CCD0] cursor-not-allowed"
                : "bg-[#C73E1D] text-white hover:bg-[#D4502A] active:bg-[#B83518]"
            )}
          >
            {isLoading ? "改善中 ..." : "文章を改善する"}
          </button>
        </div>

        <StreamingOutput
          output={output}
          isLoading={isLoading}
          error={error}
          placeholder="文章と指示を入力して「文章を改善する」をクリック"
        />
      </div>
    </div>
  );
}
