import BlurFade from "@/components/ui/blur-fade";
import { assetPath } from "@/lib/utils";
import { works } from "@/lib/works";
import Link from "next/link";

export const metadata = {
  title: "Work · Yue Hou",
  description: "Selected projects by Yue Hou.",
};

function getCover(work: (typeof works)[number]) {
  return work.gallery?.find((img) => img.placement === "hero")?.src;
}

export default function WorkPage() {
  return (
    <section className="min-h-screen bg-black pt-24 md:pt-28 pb-24 text-[#f1f1f1]">
      <div className="max-w-[100rem] mx-auto px-6 md:px-10 lg:px-14">
        <BlurFade delay={0.05} inView>
          <p className="text-[10px] uppercase tracking-[0.22em] text-white/45 mb-3 font-mono">
            Collection
          </p>
          <h1 className="text-6xl md:text-8xl lg:text-[8rem] font-semibold tracking-tight leading-[0.9] mb-8 md:mb-12">
            Work <span className="text-white/35">{works.length}</span>
          </h1>
        </BlurFade>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10">
          {works.map((w, i) => (
            <BlurFade key={w.slug} delay={0.08 + i * 0.06} inView>
              <Link href={`/work/${w.slug}`} className="group block">
                <article className="space-y-4">
                  <div className="relative aspect-[16/12] overflow-hidden rounded-[1.5rem] bg-[#f1f1f1] p-5 md:p-7">
                    <div className="absolute left-4 top-4 flex flex-wrap gap-2">
                      <span className="rounded-full bg-white px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.12em] leading-none text-black">
                        #{String(i + 1).padStart(3, "0")}
                      </span>
                      <span className="rounded-full bg-white px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.12em] leading-none text-black">
                        {w.year}
                      </span>
                    </div>
                    <div className="flex h-full items-center justify-center pt-8">
                      <div className="relative aspect-[16/9] w-[86%] overflow-hidden rounded-lg bg-black shadow-[0_16px_40px_rgba(0,0,0,0.16)]">
                        {getCover(w) && (
                          /* eslint-disable-next-line @next/next/no-img-element */
                          <img
                            src={assetPath(getCover(w) || "")}
                            alt={w.title}
                            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                            loading={i < 2 ? "eager" : "lazy"}
                          />
                        )}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center justify-between gap-4">
                    <h2 className="text-xl md:text-2xl font-semibold tracking-tight">
                      {w.title}
                    </h2>
                    <span className="shrink-0 text-[10px] font-semibold uppercase tracking-[0.14em] text-neutral-500">
                      {w.tag.split("·")[0].trim()}
                    </span>
                  </div>
                </article>
              </Link>
            </BlurFade>
          ))}
        </div>
      </div>
    </section>
  );
}
