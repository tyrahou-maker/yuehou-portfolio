"use client";
import { TextGenerateEffect } from "@/components/ui/text-generate-effect";
import { motion } from "motion/react";
import { CornerDownLeft } from "lucide-react";
import Link from "next/link";

const titleLines: Array<{ text: string; highlight?: { word: string; color: string } }> = [
  { text: "Design at" },
  { text: "the edge of" },
  { text: "AI × humans.", highlight: { word: "humans", color: "#FFA3F1" } },
];

const bottomMeta = [
  { idx: "001", label: "Product Designer" },
  { idx: "002", label: "ex-Easycash · ex-iQIYI" },
  { idx: "003", label: "Open to work, 2026" },
];

function renderHighlighted(
  text: string,
  { word, color }: { word: string; color: string }
) {
  const idx = text.indexOf(word);
  if (idx === -1) return text;
  const before = text.slice(0, idx);
  const after = text.slice(idx + word.length);
  return (
    <>
      {before}
      <span className="relative inline-block italic">
        <span className="relative z-10">{word}</span>
        <span
          aria-hidden
          className="absolute inset-x-0 bottom-[0.08em] h-[0.18em] -z-0"
          style={{ backgroundColor: color }}
        />
      </span>
      {after}
    </>
  );
}

export function Hero() {
  return (
    <section className="relative min-h-screen w-full flex flex-col pt-24 md:pt-28 pb-6 overflow-hidden">
      <div className="flex-1 grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8 max-w-[100rem] mx-auto w-full px-6 md:px-10 lg:px-14 items-end pb-10 md:pb-16">
        <div className="md:col-span-8 md:pt-20">
          <h1
            aria-label={titleLines.map((l) => l.text).join(" ")}
            className="font-semibold tracking-[-0.035em] leading-[0.9] text-[14vw] md:text-[10.5vw] lg:text-[9.5vw] 2xl:text-[10rem]"
          >
            {titleLines.map((line, i) => {
              const rendered = line.highlight
                ? renderHighlighted(line.text, line.highlight)
                : line.text;
              return (
                <motion.span
                  key={line.text}
                  initial={{ opacity: 0, y: 60 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.8,
                    delay: 0.1 + i * 0.12,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="block"
                >
                  {rendered}
                </motion.span>
              );
            })}
          </h1>
        </div>

        <div className="md:col-span-4 flex flex-col gap-7 max-w-sm md:pb-3">
          <TextGenerateEffect
            words="Product Designer · 10+ yrs。在 金融 × AI × 体验 的交界处做设计。"
            className="text-base md:text-lg text-neutral-700 leading-relaxed"
          />

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.2 }}
            className="flex flex-col gap-3"
          >
            <Link
              href="/work"
              className="group inline-flex items-center justify-center gap-2.5 px-6 py-4 border border-black bg-transparent text-black text-xs md:text-sm font-semibold uppercase tracking-[0.18em] hover:bg-black hover:text-[#f1f1f1] transition-colors w-fit"
            >
              <CornerDownLeft
                className="size-3.5 -rotate-90"
                strokeWidth={2.5}
              />
              Explore Work
            </Link>
          </motion.div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 1.5 }}
        className="w-full max-w-[100rem] mx-auto px-6 md:px-10 lg:px-14"
      >
        <div className="relative flex items-center border-t border-black pt-4">
          <span className="absolute -top-1.5 left-0 block size-3 bg-black" />
          <span className="absolute -top-1.5 right-0 block size-3 bg-black" />
          <div className="flex-1 grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-6">
            {bottomMeta.map((m) => (
              <div
                key={m.idx}
                className="flex items-baseline gap-2 text-[10px] md:text-[11px] uppercase tracking-[0.18em]"
              >
                <span className="text-neutral-400 font-mono">({m.idx})</span>
                <span className="text-neutral-800 font-medium">{m.label}</span>
              </div>
            ))}
            <div className="hidden md:flex justify-end items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-neutral-600">
              <span className="animate-bounce">↓</span>
              Scroll
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
