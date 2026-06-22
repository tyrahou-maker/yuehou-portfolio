import BlurFade from "@/components/ui/blur-fade";
import NumberTicker from "@/components/ui/number-ticker";
import {
  getWorkBySlug,
  works,
  type WorkImage,
  type WorkParagraph,
} from "@/lib/works";
import { assetPath } from "@/lib/utils";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

function InlineFigure({ img }: { img: WorkImage }) {
  return (
    <figure className="my-8 md:my-10">
      <div className="overflow-hidden rounded-xl bg-white">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={assetPath(img.src)}
          alt={img.caption || ""}
          loading="lazy"
          className="w-full h-auto block"
        />
      </div>
    </figure>
  );
}

function StorySection({
  title,
  paragraphs,
  fallback,
  images,
}: {
  title: string;
  paragraphs?: WorkParagraph[];
  fallback: string;
  images?: WorkImage[];
}) {
  return (
    <section className="mt-16">
      <div className="max-w-3xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-semibold tracking-tight mb-8">
          {title}
        </h2>
        {paragraphs && paragraphs.length > 0 ? (
          <div className="space-y-7">
            {paragraphs.map((p, i) => (
              <div key={i}>
                {p.heading && (
                  <h3 className="text-sm md:text-base font-semibold tracking-wide text-neutral-900 mb-2 flex items-start gap-3">
                    <span className="text-neutral-400 font-mono tabular-nums shrink-0">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span>{p.heading}</span>
                  </h3>
                )}
                <p
                  className={`text-neutral-700 leading-[1.8] text-base md:text-lg ${
                    p.heading ? "pl-0 md:pl-8" : ""
                  }`}
                >
                  {p.body}
                </p>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-neutral-500 leading-relaxed text-lg italic">
            {fallback}
          </p>
        )}
        </div>
      {images && images.length > 0 && (
        <div className="mt-10">
          {images.map((img) => (
            <InlineFigure key={img.src} img={img} />
          ))}
        </div>
      )}
    </section>
  );
}

export function generateStaticParams() {
  return works.map((w) => ({ slug: w.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const work = getWorkBySlug(slug);
  if (!work) return { title: "Not Found" };
  return {
    title: `${work.title} · Yue Hou`,
    description: work.description,
  };
}

export default async function WorkDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const work = getWorkBySlug(slug);
  if (!work) notFound();

  const visibleNext = works.filter(
    (w) => !w.hiddenFromHome || w.slug === slug
  );
  const visibleIdx = visibleNext.findIndex((w) => w.slug === slug);
  const next = visibleNext[(visibleIdx + 1) % visibleNext.length];

  const heroImage = work.gallery?.find((g) => g.placement === "hero");
  const backgroundImages = work.gallery?.filter(
    (g) => g.placement === "background"
  );
  const processImages = work.gallery?.filter(
    (g) => g.placement === "process"
  );
  const outcomeImages = work.gallery?.filter(
    (g) => g.placement === "outcome"
  );

  return (
    <article className="pt-32 md:pt-40 pb-24">
      <div className="max-w-[100rem] mx-auto px-6 md:px-10 lg:px-14 mb-16 md:mb-24">
        <BlurFade delay={0.05} inView>
          <Link
            href="/work"
            className="inline-flex items-center gap-2 text-sm text-neutral-600 hover:text-foreground mb-10 transition-colors"
          >
            <ArrowLeft className="size-4" />
            All work
          </Link>
          <p className="text-xs uppercase tracking-[0.2em] text-neutral-500 mb-4">
            {work.tag}
          </p>
          <h1 className="text-4xl md:text-5xl lg:text-[4.5rem] font-semibold tracking-tight leading-[1] max-w-4xl mb-8">
            {work.title}
          </h1>
          <p className="max-w-3xl text-lg md:text-2xl text-neutral-700 leading-relaxed">
            {work.overview}
          </p>
        </BlurFade>
      </div>

      {heroImage && (
        <div className="max-w-[100rem] mx-auto px-6 md:px-10 lg:px-14 mb-16 md:mb-24">
          <BlurFade delay={0.12} inView>
            <figure>
              <div className="overflow-hidden rounded-2xl bg-white">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={assetPath(heroImage.src)}
                  alt={heroImage.caption || work.title}
                  className="w-full h-auto block"
                />
              </div>
            </figure>
          </BlurFade>
        </div>
      )}

      <div className="max-w-[100rem] mx-auto px-6 md:px-10 lg:px-14 mb-16 md:mb-24">
        <BlurFade delay={0.15} inView>
          <dl className="grid grid-cols-2 md:grid-cols-4 gap-8 py-8 border-t border-b border-neutral-300">
            {[
              ["Company", work.company],
              ["Year", work.year],
              ["Role", work.role],
              ["Duration", work.duration],
            ].map(([k, v]) => (
              <div key={k}>
                <dt className="text-xs uppercase tracking-wider text-neutral-500 mb-2">
                  {k}
                </dt>
                <dd className="text-base md:text-lg font-medium">{v}</dd>
              </div>
            ))}
          </dl>
        </BlurFade>
      </div>

      {work.stats && work.stats.length > 0 && (
        <div className="max-w-[100rem] mx-auto px-6 md:px-10 lg:px-14 mb-16 md:mb-24">
          <BlurFade delay={0.25} inView>
            <div className="bg-[#C9FF6E] rounded-3xl p-10 md:p-16">
              <p className="text-xs uppercase tracking-[0.2em] text-black/60 mb-8">
                Impact
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                {work.stats.map((s) => {
                  const decimals = Number.isInteger(s.value) ? 0 : 2;
                  return (
                    <div key={s.label}>
                      <div className="text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight text-black">
                        <NumberTicker
                          value={s.value}
                          decimalPlaces={decimals}
                          className="!text-black"
                        />
                        {s.suffix}
                      </div>
                      <div className="mt-3 text-sm text-black/70 uppercase tracking-wider">
                        {s.label}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </BlurFade>
        </div>
      )}

      <div className="max-w-[100rem] mx-auto px-6 md:px-10 lg:px-14 mb-24">
        <BlurFade delay={0.35} inView>
          <StorySection
            title="背景 · 问题"
            paragraphs={work.sections?.background}
            fallback="业务背景、当前痛点、用户研究、设计约束,稍后补充。"
            images={backgroundImages}
          />
          <StorySection
            title="过程 · 决策"
            paragraphs={work.sections?.process}
            fallback="关键设计决策、对比方案、数据支撑、跨团队协作,稍后补充。"
            images={processImages}
          />
          <StorySection
            title="结果 · 反思"
            paragraphs={work.sections?.outcome}
            fallback="上线数据回收、用户反馈、个人反思与下一步,稍后补充。"
            images={outcomeImages}
          />
        </BlurFade>
      </div>

      <div className="max-w-[100rem] mx-auto px-6 md:px-10 lg:px-14 border-t border-neutral-300 pt-12">
        <Link href={`/work/${next.slug}`} className="group block">
          <p className="text-xs uppercase tracking-[0.2em] text-neutral-500 mb-4">
            Next Project
          </p>
          <div className="flex items-center justify-between gap-4">
            <h3 className="text-3xl md:text-5xl lg:text-6xl font-semibold tracking-tight truncate">
              {next.title}
            </h3>
            <ArrowUpRight className="size-8 md:size-12 shrink-0 group-hover:rotate-45 transition-transform" />
          </div>
        </Link>
      </div>
    </article>
  );
}
