import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { posts } from "@/data/blog";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/motion/reveal";
import { CTA } from "@/components/sections/cta";

export default function BlogPage() {
  const [featured, ...rest] = posts;

  return (
    <>
      <PageHero
        eyebrow="The Journal"
        title="Stories from the Atelier"
        description="Essays and investigations on ownership, engineering and the culture of the extraordinary."
        image="/images/blog/bmw-dark.jpg"
        crumb="Blog"
      />

      <section className="relative py-20">
        <div className="container-lux">
          <Reveal>
            <Link href={`/blog/${featured.slug}`} className="group grid gap-8 overflow-hidden border border-white/10 lg:grid-cols-2">
              <div className="relative aspect-[16/10] overflow-hidden lg:aspect-auto lg:min-h-[420px]">
                <Image
                  src={featured.image}
                  alt={featured.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  priority
                  className="object-cover transition-transform duration-[1400ms] group-hover:scale-[1.08]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-carbon/60 to-transparent" />
                <span className="absolute left-6 top-6 border border-gold/40 bg-carbon/60 px-3 py-1.5 text-[10px] uppercase tracking-[0.28em] text-gold backdrop-blur-sm">
                  Featured Story
                </span>
              </div>
              <div className="flex flex-col justify-center p-8 md:p-12">
                <p className="text-[10px] uppercase tracking-[0.28em] text-gold">
                  {featured.category} · {featured.date} · {featured.readTime}
                </p>
                <h2 className="mt-5 font-display text-4xl uppercase leading-[0.95] text-white transition-colors group-hover:text-gold md:text-6xl">
                  {featured.title}
                </h2>
                <p className="mt-5 max-w-lg text-base leading-relaxed text-white/55">{featured.excerpt}</p>
                <div className="mt-8 flex items-center justify-between">
                  <div>
                    <p className="font-heading text-sm font-semibold text-white">{featured.author}</p>
                    <p className="text-xs text-white/45">{featured.authorRole}</p>
                  </div>
                  <span className="flex h-12 w-12 items-center justify-center border border-gold/40 text-gold transition-colors group-hover:bg-gold group-hover:text-primary">
                    <ArrowUpRight className="h-5 w-5" aria-hidden />
                  </span>
                </div>
              </div>
            </Link>
          </Reveal>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {rest.map((p, i) => (
              <Reveal key={p.slug} delay={(i % 3) * 0.08}>
                <Link href={`/blog/${p.slug}`} className="group flex h-full flex-col overflow-hidden border border-white/10 transition-colors hover:border-gold/40">
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <Image src={p.image} alt={p.title} fill sizes="(max-width: 1024px) 100vw, 33vw" loading="lazy" className="object-cover transition-transform duration-[1300ms] group-hover:scale-[1.08]" />
                    <div className="absolute inset-0 bg-gradient-to-t from-carbon/70 to-transparent" />
                    <span className="absolute left-4 top-4 border border-white/20 bg-carbon/60 px-3 py-1 text-[9px] uppercase tracking-[0.26em] text-white/80 backdrop-blur-sm">
                      {p.category}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <p className="text-[10px] uppercase tracking-[0.26em] text-white/40">
                      {p.date} · {p.readTime}
                    </p>
                    <h3 className="mt-3 font-heading text-xl font-semibold leading-snug text-white transition-colors group-hover:text-gold">
                      {p.title}
                    </h3>
                    <p className="mt-3 line-clamp-2 flex-1 text-sm leading-relaxed text-white/50">{p.excerpt}</p>
                    <span className="mt-5 inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.24em] text-gold">
                      Read story <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTA />
    </>
  );
}
