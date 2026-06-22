"use client";
import { useRef } from "react";
import type { ReactNode } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  type MotionValue,
} from "motion/react";

const scatterWords = ["DESIGN", "DATA", "× AI"];

type ParaKind = "en" | "zh";
const paragraphs: Array<{ text: string; kind: ParaKind }> = [
  {
    text: "A UI designer with 10+ years in fintech, anchoring business goals and interaction flow while crafting visual rhythm and emotional resonance. Today I build alongside AI: Figma plugins, review automations, high-fidelity prototypes that turn design into real leverage.",
    kind: "en",
  },
  {
    text: "10 年+ UI 设计师,先后在 iQIYI 与 Easycash 主导多个核心模块,聚焦业务目标 × 交互体验,兼顾视觉效果 × 情感共鸣。",
    kind: "zh",
  },
  {
    text: "过去一年,把 AI 真正嵌进设计流里:自研 UI 走查插件、编排自动化增信工作流、用 Cursor 做高保真原型,让设计从「画图」升级为推动业务的杠杆。",
    kind: "zh",
  },
];

// 缩放与段落 reveal 参数
const IMG_SHRINK_END = 0.32;
const PARA_START = 0.18;
const PARA_STAGGER = 0.1;
const PARA_DURATION = 0.12;

// 黑块基础宽度(占 flex-1 容器宽度比例),scale 初始值 = 1 / 比例
// 18% 对应初始 scale ≈ 5.56,正好把黑块放大到铺满 container 宽度
const INITIAL_SCALE = 1 / 0.18;

export function Intro() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  const smooth = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 28,
    mass: 0.4,
    restDelta: 0.0005,
  });

  // 黑块等比缩放(内部 ScatterPanel + 角标会跟随一起缩放)
  const imgScale = useTransform(
    smooth,
    [0, IMG_SHRINK_END],
    [INITIAL_SCALE, 1],
  );

  const hintOpacity = useTransform(smooth, [0, 0.08, 0.2], [1, 1, 0]);

  return (
    <section
      ref={ref}
      className="relative h-[170vh] bg-[#f1f1f1] border-t border-black/80"
    >
      <div className="sticky top-0 h-screen overflow-hidden">
        <div className="h-full max-w-[100rem] mx-auto w-full px-6 md:px-10 lg:px-14 pt-20 md:pt-24 pb-6 md:pb-8 flex flex-col">
          <div className="mb-5 md:mb-7 flex items-center justify-between shrink-0">
            <p className="text-xs md:text-sm uppercase tracking-[0.22em] text-neutral-700">
              Improve your product sense
            </p>
            <p className="text-[10px] md:text-xs uppercase tracking-[0.2em] text-neutral-500 font-mono">
              (002) · 关于我
            </p>
          </div>

          <div className="relative flex-1 min-h-0">
            {/* 文字层:段落 + 与黑块终态尺寸一致的 float 占位 */}
            <div className="relative z-10">
              <div
                aria-hidden
                className="float-left w-[18%] aspect-[3/4] mr-5 md:mr-8 lg:mr-10 pointer-events-none"
              />

              {paragraphs.map((p, i) => {
                const start = PARA_START + i * PARA_STAGGER;
                const end = start + PARA_DURATION;
                const textClass =
                  p.kind === "en"
                    ? "text-[1.4rem] md:text-[2.1rem] lg:text-[2.6rem] xl:text-[3rem] leading-[1.1] tracking-[-0.02em] font-medium text-neutral-900"
                    : "text-[0.95rem] md:text-[1.05rem] lg:text-[1.1rem] xl:text-[1.15rem] text-neutral-700 leading-[1.65]";
                return (
                  <AnimatedParagraph
                    key={i}
                    progress={smooth}
                    start={start}
                    end={end}
                    className={`${textClass} ${i > 0 ? "mt-4 md:mt-5 lg:mt-6" : ""}`}
                  >
                    {p.text}
                  </AnimatedParagraph>
                );
              })}
            </div>

            {/* 黑块:等比 scale 缩放,内容(panel + 角标)跟随一起缩 */}
            <motion.div
              style={{ scale: imgScale, transformOrigin: "top left" }}
              className="absolute top-0 left-0 w-[18%] aspect-[3/4] bg-black overflow-hidden will-change-transform z-20"
            >
              <ScatterPanel />
              <div className="absolute top-3 left-3 flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] text-white/70 font-mono">
                <span className="block size-1.5 rounded-full bg-[#FFA3F1] animate-pulse" />
                Now / 2026
              </div>
              <div className="absolute bottom-3 right-3 text-[9px] uppercase tracking-[0.2em] text-white/40 font-mono">
                N°002
              </div>
              <div className="absolute bottom-3 left-3 text-[9px] uppercase tracking-[0.2em] text-white/50 font-mono">
                10+ yrs
              </div>
            </motion.div>
          </div>

          <motion.div
            style={{ opacity: hintOpacity }}
            className="mt-3 md:mt-4 flex items-center gap-3 text-[10px] md:text-xs uppercase tracking-[0.22em] text-neutral-500 font-mono shrink-0 relative z-30"
          >
            <span className="inline-block w-10 h-px bg-neutral-400" />
            Scroll to reveal
            <span className="animate-bounce">↓</span>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function AnimatedParagraph({
  progress,
  start,
  end,
  children,
  className,
}: {
  progress: MotionValue<number>;
  start: number;
  end: number;
  children: ReactNode;
  className?: string;
}) {
  const y = useTransform(progress, [start, end], [40, 0]);
  const opacity = useTransform(progress, [start, end], [0, 1]);
  return (
    <motion.p
      style={{ y, opacity }}
      className={`${className || ""} will-change-transform`}
    >
      {children}
    </motion.p>
  );
}

function ScatterPanel() {
  return (
    <div className="absolute inset-0 flex flex-col items-start justify-center gap-1 md:gap-1.5 lg:gap-2 px-3 md:px-4 lg:px-5 text-white">
      {scatterWords.map((word, rowIdx) => (
        <div
          key={word}
          className="flex items-baseline text-lg md:text-2xl lg:text-[2.5rem] xl:text-[3.5rem] font-semibold tracking-[-0.03em] leading-[0.95]"
        >
          {word.split("").map((ch, i) => {
            const delay = rowIdx * 0.3 + i * 0.08;
            const accentColor =
              rowIdx === 0 && ch === "I"
                ? "text-[#C9FF6E]"
                : rowIdx === 1 && ch === "A"
                  ? "text-[#FFA3F1]"
                  : rowIdx === 2 && ch === "I"
                    ? "text-[#C9FF6E]"
                    : null;
            return (
              <motion.span
                key={`${word}-${i}`}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{
                  duration: 0.6,
                  delay,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={
                  accentColor
                    ? `${accentColor} inline-block`
                    : "inline-block text-white"
                }
              >
                {ch === " " ? "\u00A0" : ch}
              </motion.span>
            );
          })}
        </div>
      ))}
    </div>
  );
}
