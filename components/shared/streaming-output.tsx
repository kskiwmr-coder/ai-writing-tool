"use client";

import { useEffect, useRef } from "react";
import { CopyButton } from "./copy-button";

interface StreamingOutputProps {
  output: string;
  isLoading: boolean;
  error: string | null;
  placeholder?: string;
}

export function StreamingOutput({
  output,
  isLoading,
  error,
  placeholder = "生成された文章がここに表示されます",
}: StreamingOutputProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (output && scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [output]);

  return (
    <div className="flex flex-col h-full min-h-[480px]">
      {/* Header bar */}
      <div className="flex items-center justify-between mb-3 h-6">
        <div className="text-[8px] tracking-[0.35em] uppercase text-[#A8B0BF] font-mono">
          Output / 生成結果
        </div>
        {output && !isLoading && <CopyButton text={output} />}
      </div>

      {/* Output container */}
      <div className="flex-1 relative border border-[#DDD9D1] bg-[#F8F6F1] overflow-hidden">
        {/* Vermillion progress line — visible while streaming */}
        <div
          className="absolute top-0 left-0 h-[2px] bg-[#C73E1D] transition-opacity duration-500 z-10"
          style={{ opacity: isLoading ? 1 : 0, width: "100%" }}
        />

        {error ? (
          <div className="p-7 text-[#D94F3A] text-[13px] leading-relaxed">
            {error}
          </div>
        ) : isLoading && !output ? (
          /* Loading skeleton */
          <div className="p-7 space-y-4 pt-9">
            {[88, 72, 80, 55, 90, 65].map((w, i) => (
              <div
                key={i}
                className="h-px bg-[#DDD9D1] animate-pulse"
                style={{
                  width: `${w}%`,
                  animationDelay: `${i * 120}ms`,
                  animationDuration: "1.8s",
                }}
              />
            ))}
          </div>
        ) : output ? (
          /* Generated text */
          <div ref={scrollRef} className="h-full overflow-y-auto p-7">
            <div className="text-[13.5px] leading-[2] text-[#253555] whitespace-pre-wrap font-light">
              {output}
              {isLoading && (
                <span className="inline-block w-[1.5px] h-[1em] bg-[#C73E1D] ml-[2px] cursor-blink align-text-bottom" />
              )}
            </div>
          </div>
        ) : (
          /* Empty state */
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
            <div className="w-8 h-px bg-[#DDD9D1]" />
            <p className="text-[10px] tracking-[0.2em] text-[#C8CCD0]">
              {placeholder}
            </p>
            <div className="w-8 h-px bg-[#DDD9D1]" />
          </div>
        )}
      </div>
    </div>
  );
}
