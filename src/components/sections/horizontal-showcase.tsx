"use client";

import { useLayoutEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import { featuredVehicles } from "@/data/vehicles";
import { formatPrice } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

export function HorizontalShowcase() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const getDistance = () => track.scrollWidth - window.innerWidth;

    const tween = gsap.to(track, {
      x: () => -getDistance(),
      ease: "none",
      scrollTrigger: {
        trigger: section,
        start: "top top",
        end: () => `+=${getDistance()}`,
        scrub: 1,
        pin: true,
        anticipatePin: 1,
        invalidateOnRefresh: true,
      },
    });

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-carbon"
      aria-label="Featured vehicle showcase"
    >
      <div className="flex min-h-screen flex-col justify-center">
        <div className="container-lux mb-10 flex items-end justify-between">
          <div>
            <div className="flex items-center gap-4">
              <span className="h-px w-10 bg-gold/70" aria-hidden />
              <span className="eyebrow">The Showcase</span>
            </div>
            <h2 className="mt-4 font-display text-6xl uppercase leading-[0.9] text-white md:text-8xl">
              Curated for <span className="text-gold-gradient">The Few</span>
            </h2>
          </div>
          <p className="hidden max-w-xs text-right text-sm leading-relaxed text-white/40 md:block">
            Scroll to travel through the collection
          </p>
        </div>

        <div ref={trackRef} className="flex w-max items-stretch gap-6 px-6 md:px-[max(1.5rem,calc((100vw-90rem)/2+1.5rem))]">
          {featuredVehicles.map((v, i) => (
            <Link
              key={v.slug}
              href={`/inventory/${v.slug}`}
              data-cursor="View"
              className="group relative block h-[62vh] w-[82vw] shrink-0 overflow-hidden border border-white/10 sm:w-[60vw] lg:w-[38vw]"
            >
              <Image
                src={v.image}
                alt={`${v.brand} ${v.name}`}
                fill
                sizes="(max-width: 640px) 82vw, (max-width: 1024px) 60vw, 38vw"
                loading="lazy"
                className="object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-[1.08]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-carbon/90 via-carbon/10 to-transparent" />
              <span className="absolute right-5 top-5 font-display text-6xl text-white/20 transition-colors group-hover:text-gold/40">
                0{i + 1}
              </span>
              <div className="absolute inset-x-0 bottom-0 p-7">
                <p className="text-[10px] uppercase tracking-[0.3em] text-gold">
                  {v.category} · {v.year}
                </p>
                <div className="mt-2 flex items-end justify-between gap-4">
                  <div>
                    <h3 className="font-heading text-2xl font-semibold text-white md:text-3xl">
                      {v.brand} {v.name}
                    </h3>
                    <p className="mt-2 font-display text-3xl text-gold">
                      {formatPrice(v.price)}
                    </p>
                  </div>
                  <div className="flex flex-col items-end gap-1 text-right text-[11px] uppercase tracking-widest text-white/55">
                    <span>{v.horsepower} HP</span>
                    <span>{v.acceleration}s · 0-100</span>
                    <span className="flex items-center gap-1 text-gold opacity-0 transition-opacity group-hover:opacity-100">
                      Discover <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
