import Link from "next/link";
import Image from "next/image";
import { ChevronRight } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";

export function PageHero({
  eyebrow,
  title,
  description,
  image,
  crumb,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  image: string;
  crumb: string;
}) {
  return (
    <section className="relative flex min-h-[60vh] items-end overflow-hidden pt-32">
      <div className="absolute inset-0">
        <Image
          src={image}
          alt=""
          aria-hidden
          fill
          sizes="100vw"
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-carbon via-carbon/70 to-carbon/40" />
        <div className="absolute inset-0 bg-gradient-to-r from-carbon/80 to-transparent" />
      </div>

      <div className="container-lux relative z-10 pb-16">
        <Reveal>
          <nav aria-label="Breadcrumb" className="mb-8 flex items-center gap-2 text-[11px] uppercase tracking-[0.24em] text-white/50">
            <Link href="/" className="transition-colors hover:text-gold">Home</Link>
            <ChevronRight className="h-3 w-3 text-gold" aria-hidden />
            <span className="text-white/80">{crumb}</span>
          </nav>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="eyebrow mb-4">{eyebrow}</p>
        </Reveal>
        <Reveal delay={0.2}>
          <h1 className="font-display text-7xl uppercase leading-[0.88] tracking-wide text-white md:text-9xl">
            {title}
          </h1>
        </Reveal>
        {description && (
          <Reveal delay={0.3}>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/60">
              {description}
            </p>
          </Reveal>
        )}
      </div>
    </section>
  );
}
