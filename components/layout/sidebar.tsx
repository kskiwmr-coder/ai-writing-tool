"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/blog",    number: "01", label: "ブログ記事生成" },
  { href: "/email",   number: "02", label: "メール作成" },
  { href: "/summary", number: "03", label: "記事要約" },
  { href: "/rewrite", number: "04", label: "文章改善" },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-[210px] shrink-0 bg-[#F0EDE7] flex flex-col h-screen sticky top-0 border-r border-[#DDD9D1]">
      {/* Brand */}
      <div className="px-7 pt-9 pb-8">
        <div className="text-[8px] tracking-[0.4em] uppercase text-[#A8B0BF] mb-3 font-mono">
          AI WRITING
        </div>
        <div
          className="text-[26px] leading-tight text-[#1B2B47] tracking-wide"
          style={{ fontFamily: "var(--font-shippori-mincho)" }}
        >
          墨塔
        </div>
        <div className="text-[10px] text-[#A8B0BF] mt-1 tracking-wider">
          Bokutou
        </div>
      </div>

      <div className="mx-7 h-px bg-[#DDD9D1]" />

      {/* Navigation */}
      <nav className="flex-1 py-4">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "relative flex items-center gap-4 px-7 py-3.5 transition-all duration-200 group",
                isActive
                  ? "text-[#1B2B47]"
                  : "text-[#A8B0BF] hover:text-[#697B96]"
              )}
            >
              {/* Active left bar */}
              <span
                className={cn(
                  "absolute left-0 top-1/2 -translate-y-1/2 w-[2px] transition-all duration-200",
                  isActive ? "h-6 bg-[#C73E1D]" : "h-0 bg-[#C73E1D]"
                )}
              />

              {/* Number */}
              <span
                className={cn(
                  "text-[9px] font-mono tracking-widest transition-colors",
                  isActive ? "text-[#C73E1D]" : "text-[#C8CCCC] group-hover:text-[#A8B0BF]"
                )}
              >
                {item.number}
              </span>

              {/* Label */}
              <span className="text-[12px] font-light tracking-wide">
                {item.label}
              </span>
            </Link>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="px-7 pb-7 pt-4 border-t border-[#DDD9D1]">
        <div className="text-[8px] tracking-[0.3em] uppercase text-[#C8CCD0] font-mono">
          gemini-2.0-flash
        </div>
      </div>
    </aside>
  );
}
