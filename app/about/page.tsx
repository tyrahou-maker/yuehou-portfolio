import BlurFade from "@/components/ui/blur-fade";
import { assetPath } from "@/lib/utils";
import { ArrowUpRight } from "lucide-react";

export const metadata = {
  title: "About · Yue Hou",
  description: "About Yue Hou, a Product Designer focused on Fintech × AI.",
};

const timeline = [
  {
    year: "2025.06–2026.05",
    company: "瓴岳科技有限公司",
    role: "资深 UI 设计师",
    details: [
      "主导 Easycash 完件模块和还款模块 UI 改版，在不改动业务流程的前提下，通过视觉系统重构、信息层级优化与状态反馈升级，推动完件转化率提升 3.79%。",
      "推动 Design Ops 建设，梳理设计交付规范、组件使用规则与走查流程，降低跨团队沟通成本，提升设计到开发的落地质量。",
      "使用 Vibe Coding 开发 AI 走查插件并探索自动化增信工作流，具备前端到 AI 能力的跨界能力。",
    ],
  },
  {
    year: "2018.08–2024.9",
    company: "爱奇艺科技有限公司",
    role: "资深 UI 设计师",
    details: [
      "负责金融科技事业部的 UI 及视觉工作，设计领域动向的研究及创新业务的设计研究与实践。",
      "主导借贷类产品的调研、设计分享及运营视觉工作，同时汇总数据并分析形成方法论指导工作。",
      "探索 AIGC 在设计领域的实践应用，结合业务，提高设计效率。",
    ],
    achievements: [
      "2022 年 Q1、2022 年 Q2、2024 年 Q1 三次获得公司优秀项目奖。",
      "主导多次改版项目和功能迭代优化，多次获得高于平均的 A+ 绩效。",
    ],
  },
  {
    year: "2015.12–2017.10",
    company: "万达信息科技有限公司",
    role: "高级 UI 设计师",
    details: [
      "负责飞凡 App 智慧医疗业务、飞凡触达 App 及酒店控操作系统整体界面设计。",
      "与硬件部门整体深度协作，负责万商会智能植物追踪用户界面设计。",
    ],
  },
];

const education = [
  {
    year: "2010.09–2014.07",
    school: "北京服装学院",
    major: "视觉传达设计 · 本科",
  },
];

const highlights = [
  "12 Years Product Design",
  "C-end App / Fintech / Growth",
  "Conversion & Clarity",
  "AI Workflow Exploration",
];

const skills = [
  "Product Design",
  "UX Research",
  "UI Visual",
  "Design System",
  "Figma",
  "AI × Figma Plugin",
  "Vibecoding",
  "AIGC Workflow",
  "Financial Product",
  "C-end App",
  "Data-informed Design",
  "Cross-team Collaboration",
];

export default function AboutPage() {
  return (
    <section className="pt-32 md:pt-40 pb-24">
      <div className="max-w-[100rem] mx-auto px-6 md:px-10 lg:px-14">
        <BlurFade delay={0.05} inView>
          <p className="text-xs uppercase tracking-[0.2em] text-neutral-500 mb-4">
            About
          </p>
          <h1 className="text-5xl md:text-7xl lg:text-[8rem] font-semibold tracking-tight leading-[0.92] mb-12">
            Hi, I&apos;m{" "}
            <span className="relative inline-block italic">
              <span className="relative z-10">Yue</span>
              <span
                aria-hidden
                className="absolute inset-x-0 bottom-[0.12em] h-[0.22em] bg-[#FFA3F1] -z-0"
              />
            </span>
            .
          </h1>
        </BlurFade>

        <BlurFade delay={0.15} inView>
          <div className="grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr] gap-12 md:gap-16 mb-24 md:mb-32 items-start">
            <div className="space-y-5 text-[0.95rem] md:text-[1.05rem] lg:text-[1.1rem] text-neutral-700 leading-[1.75]">
              <p>
                我是一名拥有 12 年互联网产品设计经验的设计师,长期负责 C 端
                App、金融产品、会员增长和运营活动设计。
              </p>
              <p>
                熟悉从需求理解、方案设计、视觉落地到上线复盘的完整流程,擅长在业务目标和用户体验之间找到平衡。
              </p>
              <p>
                我的设计关注页面转化、信息理解效率和产品品质。近阶段也在探索
                AI 工具在设计走查、流程提效和内容生成中的应用。
              </p>

              <div className="flex flex-wrap gap-2.5 pt-4">
                {highlights.map((item) => (
                  <div
                    key={item}
                    className="rounded-full bg-white px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.12em] leading-none text-black"
                  >
                    {item}
                  </div>
                ))}
              </div>
            </div>

            <aside className="lg:sticky lg:top-28 lg:-mt-32">
              <div className="relative mx-auto max-w-[17rem] bg-[#dbdbdb]">
                <span
                  aria-hidden
                  className="absolute -left-2 -top-2 h-6 w-6 border-l border-t border-black"
                />
                <span
                  aria-hidden
                  className="absolute -right-2 -top-2 h-6 w-6 border-r border-t border-black"
                />
                <span
                  aria-hidden
                  className="absolute -bottom-2 -left-2 h-6 w-6 border-b border-l border-black"
                />
                <span
                  aria-hidden
                  className="absolute -bottom-2 -right-2 h-6 w-6 border-b border-r border-black"
                />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={assetPath("/profile/yue-hou-dbdbdb.png")}
                  alt="侯悦"
                  className="relative z-10 block w-full object-contain"
                />
              </div>

            </aside>
          </div>
        </BlurFade>

        <BlurFade delay={0.25} inView>
          <h2 className="text-3xl md:text-5xl font-semibold tracking-tight mb-12">
            Career
          </h2>
          <div className="divide-y divide-neutral-300 border-t border-b border-neutral-300 mb-24">
            {timeline.map((t) => (
              <div
                key={t.company}
                className="py-8 md:py-12 grid grid-cols-1 md:grid-cols-[16rem_1fr] gap-4 md:gap-12"
              >
                <div className="text-sm md:text-base font-mono text-neutral-500">
                  {t.year}
                </div>
                <div>
                  <h3 className="text-2xl md:text-4xl font-semibold tracking-tight">
                    {t.company}
                  </h3>
                  <p className="text-neutral-600 mt-1 text-lg">{t.role}</p>
                  <ul className="text-neutral-700 mt-5 space-y-2 leading-relaxed">
                    {t.details.map((detail) => (
                      <li key={detail} className="flex gap-3">
                        <span className="mt-2 size-1.5 rounded-full bg-neutral-400 shrink-0" />
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                  {t.achievements && (
                    <div className="mt-6">
                      <p className="text-sm font-semibold text-neutral-900 mb-3">
                        工作成绩
                      </p>
                      <ul className="text-neutral-700 space-y-2 leading-relaxed">
                        {t.achievements.map((item) => (
                          <li key={item} className="flex gap-3">
                            <span className="mt-2 size-1.5 rounded-full bg-[#C9FF6E] ring-1 ring-black/10 shrink-0" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </BlurFade>

        <BlurFade delay={0.3} inView>
          <h2 className="text-3xl md:text-5xl font-semibold tracking-tight mb-12">
            Education
          </h2>
          <div className="divide-y divide-neutral-300 border-t border-b border-neutral-300 mb-24">
            {education.map((item) => (
              <div
                key={item.school}
                className="py-8 md:py-10 grid grid-cols-1 md:grid-cols-[16rem_1fr] gap-4 md:gap-12"
              >
                <div className="text-sm md:text-base font-mono text-neutral-500">
                  {item.year}
                </div>
                <div>
                  <h3 className="text-2xl md:text-4xl font-semibold tracking-tight">
                    {item.school}
                  </h3>
                  <p className="text-neutral-600 mt-1 text-lg">
                    {item.major}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </BlurFade>

        <BlurFade delay={0.35} inView>
          <h2 className="text-3xl md:text-5xl font-semibold tracking-tight mb-10">
            Toolkit
          </h2>
          <div className="flex flex-wrap gap-2.5 mb-24">
            {skills.map((s) => (
              <span
                key={s}
                className="inline-block rounded-full bg-white px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.12em] leading-none text-black"
              >
                {s}
              </span>
            ))}
          </div>
        </BlurFade>

        <BlurFade delay={0.45} inView>
          <div className="bg-black text-[#f1f1f1] rounded-3xl p-10 md:p-16">
            <p className="text-xs uppercase tracking-[0.2em] text-neutral-400 mb-4">
              Contact
            </p>
            <h2 className="text-4xl md:text-6xl lg:text-7xl font-semibold tracking-tight leading-[0.95] mb-10">
              Got a project in mind?
            </h2>
            <a
              href="mailto:524877219@qq.com"
              className="inline-flex items-center gap-2.5 px-7 py-4 bg-[#C9FF6E] text-black text-xs md:text-sm font-semibold uppercase tracking-[0.15em] hover:bg-white transition-colors"
            >
              <span className="font-mono">↳</span>
              524877219@qq.com
              <ArrowUpRight className="size-4" />
            </a>
          </div>
        </BlurFade>
      </div>
    </section>
  );
}
