import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Phone } from "lucide-react";
import { siteConfig } from "@/lib/site";
import { Reveal } from "@/components/motion/reveal";
import { Magnetic } from "@/components/motion/magnetic";
import { SplitText } from "@/components/motion/split-text";

export function CTA() {
  return (
    <section className="relative overflow-hidden py-28 md:py-40">
      <div className="absolute inset-0" aria-hidden>
        <Image
          src="/images/lifestyle/night-mustang.jpg"
          alt=""
          fill
          sizes="100vw"
          loading="lazy"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-carbon/80" />
        <div className="absolute inset-0 bg-gradient-to-b from-carbon via-transparent to-carbon" />
      </div>

      <div className="container-lux relative text-center">
        <Reveal>
          <p className="eyebrow mb-5">Begin the journey</p>
        </Reveal>
        <h2 className="font-display text-6xl uppercase leading-[0.9] text-white md:text-[9rem]">
          <SplitText text="The keys are waiting" />
        </h2>
        <Reveal delay={0.2}>
          <p className="mx-auto mt-7 max-w-xl text-base leading-relaxed text-white/60">
            Schedule a private viewing, arrange financing in an afternoon, and take
            delivery of the vehicle you were always meant to own.
          </p>
        </Reveal>
        <Reveal delay={0.3}>
          <div className="mt-11 flex flex-wrap items-center justify-center gap-4">
            <Magnetic>
              <Link
                href="/book-test-drive"
                className="group inline-flex h-14 items-center gap-3 bg-gold px-10 text-xs font-semibold uppercase tracking-[0.24em] text-primary transition-all hover:bg-gold-light"
              >
                Book a Test Drive
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
              </Link>
            </Magnetic>
            <Magnetic>
              <a
                href={`tel:${siteConfig.phone.replace(/[^+\d]/g, "")}`}
                className="inline-flex h-14 items-center gap-3 border border-white/25 px-10 text-xs uppercase tracking-[0.24em] text-white transition-all hover:border-gold hover:text-gold"
              >
                <Phone className="h-4 w-4" aria-hidden />
                {siteConfig.phone}
              </a>
            </Magnetic>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
