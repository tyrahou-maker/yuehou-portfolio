"use client";
import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import {
  PixelWave,
  PixelPlus,
  PixelArrow,
} from "@/components/ui/pixel-icons";

const cards = [
  {
    Icon: PixelWave,
    eyebrow: "01 · Design",
    title: "Product\nDesign",
    desc: "端到端主导金融业务设计。研究、信息架构、UI、埋点复盘全链路,贴着业务数据做决策,让每一步都有迹可循。",
    baseRotate: -8,
  },
  {
    Icon: PixelPlus,
    eyebrow: "02 · AI",
    title: "AI ×\nDesign",
    desc: "AIGC 融入设计与协作。自研 UI 还原度走查插件、编排增信自动化工作流,把 AI 变成团队真正能用的效率杠杆。",
    baseRotate: 0,
  },
  {
    Icon: PixelArrow,
    eyebrow: "03 · Code",
    title: "Vibe\ncoding",
    desc: "Cursor + AI 写插件、建站、做高保真原型。打破设计师与工程师的边界,让想法直接落地成看得见的东西。",
    baseRotate: 8,
  },
];

type ParallaxCardProps = {
  card: (typeof cards)[number];
  index: number;
  progress: MotionValue<number>;
};

function ParallaxCard({ card, index, progress }: ParallaxCardProps) {
  // Each card has independent parallax behaviour.
  // Outer cards travel more, the middle one moves in the opposite direction
  // to create a clear staggered / wind-blown feel as the user scrolls.
  const yRanges: [number, number][] = [
    [420, -380],
    [-220, 220],
    [380, -420],
  ];
  const rotateRanges: [number, number, number][] = [
    [-14, -8, -2],
    [6, 0, -6],
    [2, 8, 14],
  ];

  const y = useTransform(progress, [0, 1], yRanges[index]);
  const rotate = useTransform(progress, [0, 0.5, 1], rotateRanges[index]);
  const scale = useTransform(progress, [0, 0.45, 0.55, 1], [0.88, 1, 1, 0.88]);

  const Icon = card.Icon;

  return (
    <motion.div
      style={{ y, rotate, scale }}
      className="bg-[#0D0D0D] rounded-[28px] p-8 md:p-10 border border-white/10 min-h-[28rem] md:min-h-[32rem] flex flex-col justify-between shadow-2xl shadow-black/40 will-change-transform"
    >
      <div>
        <Icon className="size-20 md:size-24 mb-12 md:mb-16" />
        <h3 className="text-3xl md:text-4xl lg:text-5xl font-semibold tracking-tight leading-[0.95] whitespace-pre-line mb-6">
          {card.title}
        </h3>
        <p className="text-sm md:text-base text-neutral-400 leading-relaxed max-w-[22rem]">
          {card.desc}
        </p>
      </div>
      <p className="text-[11px] uppercase tracking-[0.2em] text-neutral-600 mt-10 font-mono">
        {card.eyebrow}
      </p>
    </motion.div>
  );
}

export function Capabilities() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  return (
    <section
      ref={sectionRef}
      className="relative bg-[#121212] text-[#f1f1f1] overflow-hidden py-24 md:py-40 md:min-h-[150vh]"
    >
      <div className="max-w-[100rem] mx-auto px-6 md:px-10 lg:px-14 mb-20 md:mb-32">
        <p className="text-xs uppercase tracking-[0.25em] text-neutral-500 mb-4">
          What I bring · 03
        </p>
        <h2 className="text-5xl md:text-7xl lg:text-[6.5rem] font-semibold tracking-tight leading-[0.95] max-w-5xl">
          Design at the intersection
          <span className="block mt-2">
            of{" "}
            <span className="italic text-neutral-500">finance</span>
            ,{" "}
            <span className="italic text-neutral-500">AI</span> and{" "}
            <span className="text-[#FFA3F1]">humans</span>.
          </span>
        </h2>
      </div>

      <div className="max-w-[100rem] mx-auto px-6 md:px-10 lg:px-14 [perspective:1200px]">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {cards.map((c, i) => (
            <ParallaxCard
              key={c.title}
              card={c}
              index={i}
              progress={scrollYProgress}
            />
          ))}
        </div>

        <div className="mt-24 md:mt-40 flex flex-col md:flex-row md:items-end md:justify-between gap-8">
          <p className="text-2xl md:text-4xl lg:text-5xl font-semibold tracking-tight max-w-3xl leading-tight">
            <span className="text-neutral-500">Learn it.</span>{" "}
            <span className="text-neutral-500">Tweak it.</span>{" "}
            <span className="text-[#C9FF6E]">Ship it.</span>
          </p>
          <a
            href="/about"
            className="group inline-flex items-center gap-2.5 px-6 py-4 bg-[#C9FF6E] text-black text-xs md:text-sm font-semibold uppercase tracking-[0.15em] hover:bg-white transition-colors self-start"
          >
            <span className="font-mono">↳</span>
            More about me
          </a>
        </div>
      </div>
    </section>
  );
}
