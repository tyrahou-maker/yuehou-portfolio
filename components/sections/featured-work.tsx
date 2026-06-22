"use client";
import BlurFade from "@/components/ui/blur-fade";
import NumberTicker from "@/components/ui/number-ticker";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

type Shape = "rect" | "wide" | "scalloped";

type FeaturedItem = {
  slug: string;
  value: number;
  suffix: string;
  label: string;
  title: string;
  shape: Shape;
  bgClass?: string;
  textClass?: string;
  radius?: string;
  // 初始 transform(rotate)+ hover 时的 transform
  rotateInitial?: string;
  rotateHover?: string;
  scallopedFill?: string;
};

const featuredItems: FeaturedItem[] = [
  {
    slug: "easycash-completion",
    value: 3.79,
    suffix: "%",
    label: "完件率提升",
    title: "Easycash · 完件全流程视觉系统重构",
    shape: "rect",
    bgClass: "bg-[#C9FF6E]",
    textClass: "text-black",
    radius: "rounded-[1.45rem]",
    rotateInitial: "-rotate-[5deg]",
    rotateHover: "group-hover:rotate-0 group-hover:scale-[1.04]",
  },
  {
    slug: "iqiyi-wealth",
    value: 37.35,
    suffix: "%",
    label: "新用户开户",
    title: "爱奇艺 · 财富 2.0 升级",
    shape: "wide",
    bgClass: "bg-white",
    textClass: "text-black",
    radius: "rounded-[1.4rem]",
    rotateInitial: "rotate-0",
    rotateHover: "group-hover:-rotate-3 group-hover:scale-[1.04]",
  },
  {
    slug: "iqiyi-cashier",
    value: 42.73,
    suffix: "%",
    label: "收银台转化率",
    title: "爱奇艺 · 收银台升级",
    shape: "scalloped",
    textClass: "text-black",
    scallopedFill: "#FFA3F1",
    rotateInitial: "rotate-0",
    rotateHover: "group-hover:rotate-[15deg] group-hover:scale-[1.05]",
  },
  {
    slug: "credit-workflow",
    value: 3,
    suffix: "×",
    label: "增信物料产出提速",
    title: "AIGC · 增信工作流",
    shape: "wide",
    bgClass: "bg-[#0D0D0D]",
    textClass: "text-white",
    radius: "rounded-[1.45rem]",
    rotateInitial: "rotate-[5deg]",
    rotateHover: "group-hover:rotate-0 group-hover:scale-[1.04]",
  },
];

// 12 瓣 scalloped(花瓣)形,viewBox 200x200 与卡片 1:1 一致
function ScallopedShape({ fill }: { fill: string }) {
  return (
    <svg
      className="absolute inset-0 h-full w-full"
      viewBox="-32 -32 264 264"
      preserveAspectRatio="none"
      aria-hidden
    >
      <g fill={fill}>
        <rect x="0" y="0" width="200" height="200" />
        {/* top edge */}
        <circle cx="0" cy="0" r="28" />
        <circle cx="50" cy="0" r="28" />
        <circle cx="100" cy="0" r="28" />
        <circle cx="150" cy="0" r="28" />
        <circle cx="200" cy="0" r="28" />
        {/* right edge */}
        <circle cx="200" cy="50" r="28" />
        <circle cx="200" cy="100" r="28" />
        <circle cx="200" cy="150" r="28" />
        <circle cx="200" cy="200" r="28" />
        {/* bottom edge */}
        <circle cx="150" cy="200" r="28" />
        <circle cx="100" cy="200" r="28" />
        <circle cx="50" cy="200" r="28" />
        <circle cx="0" cy="200" r="28" />
        {/* left edge */}
        <circle cx="0" cy="150" r="28" />
        <circle cx="0" cy="100" r="28" />
        <circle cx="0" cy="50" r="28" />
      </g>
    </svg>
  );
}

export function FeaturedWork() {
  return (
    <section className="py-24 md:py-32 bg-[#f1f1f1]">
      <div className="max-w-[100rem] mx-auto px-6 md:px-10 lg:px-14">
        <BlurFade delay={0.1} inView>
          <p className="text-xs uppercase tracking-[0.2em] text-neutral-500 mb-4">
            Featured Work
          </p>
          <h2 className="text-4xl md:text-6xl lg:text-7xl font-semibold tracking-tight leading-[0.95] max-w-4xl mb-16 md:mb-20">
            Selected projects, <br />
            <span className="text-neutral-400">from fintech to AI.</span>
          </h2>
        </BlurFade>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          {featuredItems.map((item, i) => {
            const decimals = Number.isInteger(item.value) ? 0 : 2;
            return (
              <BlurFade key={item.slug} delay={0.1 + i * 0.08} inView>
                <Link href={`/work/${item.slug}`} className="group block">
                  <div className="relative aspect-square">
                    {/* 形状层 — 独立 transform,hover 时旋转/摆正/缩放 */}
                    <div
                      className={`absolute inset-0 ${item.rotateInitial} ${item.rotateHover} transition-transform duration-500 ease-out will-change-transform`}
                    >
                      {item.shape === "scalloped" ? (
                        <ScallopedShape
                          fill={item.scallopedFill || "#FFFFFF"}
                        />
                      ) : item.shape === "wide" ? (
                        <div
                          className={`absolute inset-x-[1%] top-1/2 h-[80%] -translate-y-1/2 ${item.bgClass} ${item.radius}`}
                        />
                      ) : (
                        <div
                          className={`absolute inset-[4%] ${item.bgClass} ${item.radius}`}
                        />
                      )}
                    </div>

                    {/* 内容层 — 始终保持稳定 */}
                    <div
                      className={`relative h-full px-[6%] py-[8%] flex flex-col items-center justify-center text-center ${item.textClass}`}
                    >
                      {/* 数字 + 右上角小角标后缀 */}
                      <div className="font-semibold tracking-[-0.025em] leading-none flex items-start justify-center text-[clamp(1.875rem,5vw,5rem)]">
                        <NumberTicker
                          value={item.value}
                          decimalPlaces={decimals}
                          className="!text-current leading-none"
                        />
                        <span className="text-[0.36em] font-semibold ml-0.5 mt-[0.06em] leading-none">
                          {item.suffix}
                        </span>
                      </div>

                      <p className="mt-[6%] uppercase tracking-[0.16em] opacity-60 text-[clamp(0.5rem,0.78vw,0.6875rem)] whitespace-nowrap">
                        {item.label}
                      </p>
                      <p className="mt-[2%] max-w-[92%] font-medium opacity-85 leading-tight text-[clamp(0.5625rem,0.92vw,0.8125rem)]">
                        {item.title}
                      </p>
                    </div>
                  </div>
                </Link>
              </BlurFade>
            );
          })}
        </div>

        <div className="mt-16 flex justify-center">
          <Link
            href="/work"
            className="group inline-flex items-center gap-2.5 px-6 py-4 border border-black bg-transparent text-black text-xs md:text-sm font-semibold uppercase tracking-[0.15em] hover:bg-black hover:text-[#f1f1f1] transition-colors"
          >
            <span className="font-mono">↳</span>
            See all projects
            <ArrowUpRight className="size-4 group-hover:rotate-45 transition-transform" />
          </Link>
        </div>
      </div>
    </section>
  );
}
