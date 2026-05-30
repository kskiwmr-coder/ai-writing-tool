"use client";

import { useState } from "react";
import { useStreaming } from "@/hooks/use-streaming";
import { StreamingOutput } from "@/components/shared/streaming-output";
import { cn } from "@/lib/utils";
import type { EmailRequest } from "@/lib/types";

const RECIPIENT_OPTIONS: { value: EmailRequest["recipientType"]; label: string; sub: string }[] = [
  { value: "colleague", label: "同僚", sub: "社内" },
  { value: "boss", label: "上司", sub: "目上の方" },
  { value: "client", label: "取引先", sub: "顧客" },
];

const TONE_OPTIONS: { value: EmailRequest["tone"]; label: string }[] = [
  { value: "formal", label: "丁寧" },
  { value: "friendly", label: "親しみやすい" },
  { value: "casual", label: "カジュアル" },
];

export default function EmailPage() {
  const { output, isLoading, error, generate } = useStreaming();
  const [purpose, setPurpose] = useState("");
  const [recipientType, setRecipientType] = useState<EmailRequest["recipientType"]>("colleague");
  const [keyPoints, setKeyPoints] = useState("");
  const [tone, setTone] = useState<EmailRequest["tone"]>("formal");

  const handleGenerate = () => {
    if (!purpose.trim() || isLoading) return;
    generate("/api/email", { purpose, recipientType, keyPoints, tone } satisfies EmailRequest);
  };

  return (
    <div className="flex flex-col max-w-6xl mx-auto">
      <header className="mb-10">
        <div className="text-[8px] tracking-[0.4em] uppercase text-[#C73E1D] mb-4 font-mono">
          Tool 02 — Email Writing
        </div>
        <h1
          className="text-[42px] font-semibold text-[#1B2B47] leading-tight tracking-wide"
          style={{ fontFamily: "var(--font-shippori-mincho)" }}
        >
          メール作成
        </h1>
        <p className="text-[11px] text-[#A8B0BF] mt-2.5 tracking-[0.05em]">
          用件を入力すると、AIが適切なメール文を作成します
        </p>
        <div className="mt-6 h-px bg-[#DDD9D1]" />
      </header>

      <div className="grid grid-cols-[5fr_7fr] gap-12">
        <div className="space-y-9">
          <div>
            <label className="block text-[8px] tracking-[0.35em] uppercase text-[#A8B0BF] mb-3 font-mono">
              目的・件名
            </label>
            <input
              className="w-full bg-transparent border-b border-[#DDD9D1] text-[#1B2B47] placeholder:text-[#C8CCD0] pb-3 text-[13px] font-light focus:outline-none focus:border-[#C73E1D] transition-colors duration-200"
              placeholder="例：会議の日程調整をお願いしたい"
              value={purpose}
              onChange={(e) => setPurpose(e.target.value)}
              onKeyDown={(e) => { if (e.key === "Enter") handleGenerate(); }}
            />
          </div>

          <div>
            <label className="block text-[8px] tracking-[0.35em] uppercase text-[#A8B0BF] mb-3 font-mono">
              宛先の種類
            </label>
            <div className="grid grid-cols-3 gap-2">
              {RECIPIENT_OPTIONS.map(({ value, label, sub }) => (
                <button
                  key={value}
                  onClick={() => setRecipientType(value)}
                  className={cn(
                    "py-3 text-center border transition-all duration-150",
                    recipientType === value
                      ? "border-[#C73E1D] bg-[#C73E1D]/5"
                      : "border-[#DDD9D1] hover:border-[#B4BCCA]"
                  )}
                >
                  <div className={cn(
                    "text-[11px] transition-colors",
                    recipientType === value ? "text-[#C73E1D]" : "text-[#A8B0BF]"
                  )}>
                    {label}
                  </div>
                  <div className="text-[9px] text-[#C8CCD0] mt-0.5 font-mono">{sub}</div>
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-[8px] tracking-[0.35em] uppercase text-[#A8B0BF] mb-3 font-mono">
              トーン
            </label>
            <div className="flex gap-2">
              {TONE_OPTIONS.map(({ value, label }) => (
                <button
                  key={value}
                  onClick={() => setTone(value)}
                  className={cn(
                    "flex-1 py-2 text-[11px] border transition-all duration-150",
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
              含めたい要点 <span className="text-[#C8CCD0]">（任意）</span>
            </label>
            <textarea
              className="w-full bg-transparent border border-[#DDD9D1] text-[#1B2B47] placeholder:text-[#C8CCD0] p-3 text-[12px] font-light focus:outline-none focus:border-[#C73E1D] transition-colors duration-200 resize-none"
              placeholder={"例：\n・3月15日（金）14時を希望\n・場所はオンライン"}
              value={keyPoints}
              onChange={(e) => setKeyPoints(e.target.value)}
              rows={4}
            />
          </div>

          <button
            onClick={handleGenerate}
            disabled={isLoading || !purpose.trim()}
            className={cn(
              "w-full py-3.5 text-[10px] tracking-[0.35em] uppercase font-mono transition-all duration-200",
              isLoading || !purpose.trim()
                ? "bg-[#EDE9E2] text-[#C8CCD0] cursor-not-allowed"
                : "bg-[#C73E1D] text-white hover:bg-[#D4502A] active:bg-[#B83518]"
            )}
          >
            {isLoading ? "作成中 ..." : "メールを作成する"}
          </button>
        </div>

        <StreamingOutput
          output={output}
          isLoading={isLoading}
          error={error}
          placeholder="目的を入力して「メールを作成する」をクリック"
        />
      </div>
    </div>
  );
}
