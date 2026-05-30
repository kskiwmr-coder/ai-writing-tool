"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

interface CopyButtonProps {
  text: string;
}

export function CopyButton({ text }: CopyButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <button
      onClick={handleCopy}
      className="flex items-center gap-1.5 text-[8px] tracking-[0.3em] uppercase font-mono transition-colors duration-200 text-[#A8B0BF] hover:text-[#C73E1D]"
    >
      {copied ? (
        <>
          <Check size={8} strokeWidth={2.5} />
          <span>COPIED</span>
        </>
      ) : (
        <>
          <Copy size={8} strokeWidth={2} />
          <span>COPY</span>
        </>
      )}
    </button>
  );
}
