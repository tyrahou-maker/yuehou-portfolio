import Link from "next/link";
import { IconBrandWechat, IconMail } from "@tabler/icons-react";

export function Footer() {
  return (
    <footer className="bg-[#121212] text-white">
      <div className="max-w-[100rem] mx-auto px-6 md:px-10 lg:px-14">
        {/* 大字问候 */}
        <div className="pt-24 md:pt-32">
          <p className="text-xs uppercase tracking-[0.2em] text-white/50 mb-6">
            Let&apos;s work together
          </p>
          <h3 className="text-5xl md:text-7xl lg:text-8xl font-semibold tracking-tight leading-[0.95]">
            Say hi
            <span className="inline-flex align-middle ml-3 gap-1.5 md:gap-2">
              <span className="inline-block size-7 md:size-10 rounded-full bg-[#C9FF6E]" />
              <span className="inline-block size-7 md:size-10 rounded-full bg-[#FFA3F1]" />
            </span>
          </h3>
        </div>

        {/* 联系信息 2 列 */}
        <div className="mt-16 md:mt-20 grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-12 pb-16">
          {/* Email */}
          <div className="md:col-span-6">
            <p className="text-[11px] uppercase tracking-[0.22em] text-white/50 mb-4 flex items-center gap-2">
              <IconMail className="size-3.5" strokeWidth={2} />
              Email
            </p>
            <a
              href="mailto:524877219@qq.com"
              className="inline-block text-lg md:text-xl font-medium text-white underline underline-offset-4 decoration-white/30 hover:decoration-white transition-all break-all"
            >
              524877219@qq.com
            </a>
            <p className="mt-3 text-xs text-white/50 leading-relaxed">
              合作、面试、约聊,邮件最稳妥
            </p>
          </div>

          {/* WeChat */}
          <div className="md:col-span-6">
            <p className="text-[11px] uppercase tracking-[0.22em] text-white/50 mb-4 flex items-center gap-2">
              <IconBrandWechat className="size-3.5" strokeWidth={2} />
              WeChat
            </p>
            <p className="text-lg md:text-xl font-medium font-mono tracking-tight text-white select-all">
              houyue444892
            </p>
            <p className="mt-3 text-xs text-white/50 leading-relaxed">
              添加请备注「来源 + 意向」
            </p>
          </div>
        </div>

        {/* 分隔线 + 版权 */}
        <div className="border-t border-white/10 py-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4 text-xs text-white/50">
          <div className="flex gap-5">
            <Link
              href="/work"
              className="hover:text-white transition-colors"
            >
              Work
            </Link>
            <Link
              href="/about"
              className="hover:text-white transition-colors"
            >
              About
            </Link>
          </div>
          <p className="text-white/40">© 2026 Yue Hou · 设计探索</p>
        </div>
      </div>
    </footer>
  );
}
