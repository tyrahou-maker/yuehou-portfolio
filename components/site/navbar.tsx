"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { CornerDownLeft } from "lucide-react";

const navLinks = [
  { label: "Work", href: "/work" },
  { label: "About", href: "/about" },
];

// 字母 hover 翻牌效果 — 参考 madewithgsap.com/effects
// 每个字符两层叠放,hover 时整体上移 100%,实现「上滑揭示」感
function HoverFlipText({ text }: { text: string }) {
  return (
    <span className="inline-flex" aria-label={text}>
      {text.split("").map((ch, i) => {
        const char = ch === " " ? "\u00A0" : ch;
        const delay = `${i * 28}ms`;
        return (
          <span
            key={i}
            className="relative inline-block overflow-hidden leading-[1.05]"
            aria-hidden
          >
            <span
              className="inline-block transition-transform duration-[600ms] ease-[cubic-bezier(0.65,0,0.35,1)] group-hover:-translate-y-full will-change-transform"
              style={{ transitionDelay: delay }}
            >
              {char}
            </span>
            <span
              className="absolute left-0 top-full inline-block transition-transform duration-[600ms] ease-[cubic-bezier(0.65,0,0.35,1)] group-hover:-translate-y-full will-change-transform"
              style={{ transitionDelay: delay }}
            >
              {char}
            </span>
          </span>
        );
      })}
    </span>
  );
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const isDarkPage = pathname === "/work" || pathname.startsWith("/work/");
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        scrolled
          ? isDarkPage
            ? "backdrop-blur-md bg-black/75 border-b border-white/10"
            : "backdrop-blur-md bg-[#f1f1f1]/80 border-b border-neutral-300/60"
          : "bg-transparent"
      )}
    >
      <div className="max-w-[100rem] mx-auto px-6 md:px-10 lg:px-14 py-5 flex items-center justify-between">
        <Link
          href="/"
          className={cn(
            "group text-sm md:text-base font-semibold tracking-tight flex items-center gap-2 transition-colors",
            isDarkPage ? "text-white" : "text-black"
          )}
        >
          <HoverFlipText text="Made With Yue" />
          <sup
            className={cn(
              "text-[10px] font-normal font-mono",
              isDarkPage ? "text-white/45" : "text-neutral-500"
            )}
          >
            {new Date().getFullYear() - 2019}y
          </sup>
        </Link>
        <div className="flex items-center gap-6 md:gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "group text-sm font-medium transition-colors",
                isDarkPage
                  ? "text-white/70 hover:text-white"
                  : "text-neutral-700 hover:text-foreground"
              )}
            >
              <HoverFlipText text={link.label} />
            </Link>
          ))}
          <a
            href="mailto:hi@yuehou.com"
            className="hidden md:inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.15em] px-4 py-2.5 bg-[#C9FF6E] text-black hover:bg-black hover:text-[#C9FF6E] transition-colors"
          >
            <CornerDownLeft className="size-3 -rotate-90" strokeWidth={2.5} />
            Say Hi
          </a>
        </div>
      </div>
    </nav>
  );
}
