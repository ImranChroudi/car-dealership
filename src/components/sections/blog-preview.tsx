import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { posts } from "@/data/blog";
import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/motion/reveal";

export function BlogPreview() {
  const featured = posts[0];
  const rest = posts.slice(1, 3);

  return (
    <section className="relative overflow-hidden py-24 md:py-32">
      <div className="container-lux relative">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            eyebrow="The Journal"
            title="Stories from the Atelier"
            description="Essays on ownership, engineering and the culture of the extraordinary."
          />
          <Reveal delay={0.2}>
            <Link
              href="/blog"
              className="group inline-flex h-12 items-center gap-2 border border-white/20 px-7 text-[11px] uppercase tracking-[0.26em] text-white transition-all hover:border-gold hover:text-gold"
            >
              All Articles
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
            </Link>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          <Reveal className="lg:col-span-1">
            <Link href={`/blog/${featured.slug}`} className="group block h-full overflow-hidden border border-white/10">
              <div className="relative aspect-[4/5] overflow-hidden">
                <Image
                  src={featured.image}
                  alt={featured.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  loading="lazy"
                  className="object-cover transition-transform duration-[1300ms] group-hover:scale-[1.08]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-carbon/90 to-transparent" />
                <span className="absolute left-5 top-5 border border-gold/40 bg-carbon/60 px-3 py-1 text-[10px] uppercase tracking-[0.26em] text-gold backdrop-blur-sm">
                  Featured
                </span>
              </div>
              <div className="p-6">
                <p className="text-[10px] uppercase tracking-[0.28em] text-white/40">
                  {featured.category} · {featured.readTime}
                </p>
                <h3 className="mt-3 font-heading text-xl font-semibold leading-snug text-white transition-colors group-hover:text-gold">
                  {featured.title}
                </h3>
                <span className="mt-5 inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.24em] text-gold">
                  Read <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
                </span>
              </div>
            </Link>
          </Reveal>

          <div className="flex flex-col gap-6 lg:col-span-2">
            {rest.map((p, i) => (
              <Reveal key={p.slug} delay={0.1 + i * 0.1}>
                <Link href={`/blog/${p.slug}`} className="group grid gap-5 border border-white/10 p-6 transition-colors hover:border-gold/40 sm:grid-cols-[220px_1fr] sm:p-7">
                  <div className="relative aspect-[16/10] overflow-hidden sm:aspect-auto">
                    <Image
                      src={p.image}
                      alt={p.title}
                      fill
                      sizes="(max-width: 640px) 100vw, 220px"
                      loading="lazy"
                      className="object-cover transition-transform duration-[1300ms] group-hover:scale-[1.08]"
                    />
                  </div>
                  <div className="flex flex-col justify-center">
                    <p className="text-[10px] uppercase tracking-[0.28em] text-white/40">
                      {p.category} · {p.readTime}
                    </p>
                    <h3 className="mt-3 font-heading text-2xl font-semibold leading-snug text-white transition-colors group-hover:text-gold">
                      {p.title}
                    </h3>
                    <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-white/50">
                      {p.excerpt}
                    </p>
                    <span className="mt-5 inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.24em] text-gold">
                      Read story <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
