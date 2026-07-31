"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Star, Play, X, Quote, BadgeCheck } from "lucide-react";
import { testimonials, googleReviews } from "@/data/testimonials";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/motion/reveal";
import { Counter } from "@/components/motion/counter";
import { Marquee } from "@/components/motion/marquee";
import { CTA } from "@/components/sections/cta";
import { cn } from "@/lib/utils";

const VIDEOS = [
  {
    id: "t1",
    name: "Alexander Whitmore",
    role: "CEO, Whitmore Capital",
    thumb: "/images/showroom/showroom-main.jpg",
    quote: "From first enquiry to delivery, flawless.",
  },
  {
    id: "t2",
    name: "Layla Haddad",
    role: "Architect, Dubai",
    thumb: "/images/lifestyle/drive-blue.jpg",
    quote: "They found the exact car I described.",
  },
  {
    id: "t3",
    name: "Daniel Reyes",
    role: "Investment Director, Miami",
    thumb: "/images/vehicles/mercedes-amg-gt.jpg",
    quote: "Financing arranged in 48 hours.",
  },
];

export default function TestimonialsPage() {
  const [video, setVideo] = useState<string | null>(null);

  return (
    <>
      <PageHero
        eyebrow="Word of mouth, at scale"
        title="Testimonials"
        description="Thousands of owners, one recurring sentence: 'this is how it should be done.' Read their stories below."
        image="/images/lifestyle/drive-coast.jpg"
        crumb="Testimonials"
      />

      <section className="relative py-20">
        <div className="container-lux">
          <div className="grid gap-px overflow-hidden border border-white/10 bg-white/10 md:grid-cols-3">
            <div className="flex items-center gap-6 bg-carbon p-8">
              <p className="font-display text-8xl text-gold">
                <Counter to={googleReviews.rating} decimals={1} duration={1.5} />
              </p>
              <div>
                <div className="flex gap-1 text-gold" aria-label="4.9 out of 5">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Star key={i} className="h-4 w-4 fill-gold" aria-hidden />
                  ))}
                </div>
                <p className="mt-2 text-sm text-white/50">{googleReviews.source}</p>
              </div>
            </div>
            <div className="flex flex-col justify-center bg-carbon p-8">
              <p className="font-display text-6xl text-white">
                <Counter to={googleReviews.count} />
              </p>
              <p className="mt-2 text-[11px] uppercase tracking-[0.24em] text-white/45">Verified reviews</p>
            </div>
            <div className="flex flex-col justify-center bg-carbon p-8">
              <p className="font-display text-6xl text-gold">98%</p>
              <p className="mt-2 text-[11px] uppercase tracking-[0.24em] text-white/45">Would recommend us</p>
            </div>
          </div>
        </div>
      </section>

      <section className="relative py-20">
        <div className="container-lux">
          <SectionHeading
            eyebrow="In their words"
            title="Client Stories"
            align="center"
          />
          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {testimonials.map((t, i) => (
              <Reveal key={t.name} delay={(i % 3) * 0.08}>
                <figure className="glass relative flex h-full flex-col p-8 transition-colors hover:border-gold/30">
                  <Quote className="absolute right-7 top-7 h-8 w-8 text-gold/20" aria-hidden />
                  <div className="flex gap-1" aria-label={`${t.rating} out of 5 stars`}>
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star key={s} className="h-3.5 w-3.5 fill-gold text-gold" aria-hidden />
                    ))}
                  </div>
                  <blockquote className="mt-5 flex-1 text-sm leading-relaxed text-white/75">
                    &ldquo;{t.quote}&rdquo;
                  </blockquote>
                  <figcaption className="mt-7 flex items-center gap-3 border-t border-white/10 pt-5">
                    <span className="flex h-11 w-11 items-center justify-center rounded-full border border-gold/40 bg-gold/10 text-xs font-semibold text-gold">
                      {t.initials}
                    </span>
                    <div>
                      <p className="flex items-center gap-1.5 font-heading text-sm font-semibold text-white">
                        {t.name}
                        <BadgeCheck className="h-4 w-4 text-gold" aria-label="Verified" />
                      </p>
                      <p className="text-xs text-white/45">{t.role}</p>
                    </div>
                    <span className="ml-auto hidden text-right text-[10px] uppercase tracking-[0.2em] text-white/35 sm:block">
                      {t.vehicle}
                    </span>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="relative py-20">
        <div className="container-lux">
          <SectionHeading
            eyebrow="Watch & listen"
            title="Video Testimonials"
            description="Hear our clients describe the AURUM difference, in their own words."
          />
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {VIDEOS.map((v, i) => (
              <Reveal key={v.id} delay={i * 0.1}>
                <button
                  onClick={() => setVideo(v.id)}
                  className="group relative block w-full overflow-hidden border border-white/10 text-left"
                  aria-label={`Play testimonial from ${v.name}`}
                >
                  <div className="relative aspect-[16/10]">
                    <Image src={v.thumb} alt="" fill sizes="(max-width: 768px) 100vw, 33vw" loading="lazy" className="object-cover transition-transform duration-[1200ms] group-hover:scale-[1.08]" />
                    <div className="absolute inset-0 bg-gradient-to-t from-carbon/90 via-carbon/30 to-transparent" />
                    <span className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-gold/60 bg-carbon/50 text-gold backdrop-blur-sm transition-all group-hover:scale-110 group-hover:bg-gold group-hover:text-primary">
                      <Play className="ml-1 h-6 w-6 fill-current" aria-hidden />
                    </span>
                  </div>
                  <div className="p-6">
                    <p className="text-sm italic text-white/70">&ldquo;{v.quote}&rdquo;</p>
                    <p className="mt-3 font-heading text-sm font-semibold text-white">{v.name}</p>
                    <p className="text-xs text-white/45">{v.role}</p>
                  </div>
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden border-y border-white/10 bg-carbon py-12" aria-label="Customer stories marquee">
        <Marquee reverse>
          {testimonials.map((t) => (
            <div key={t.name} className="mx-8 flex max-w-md flex-col gap-2">
              <div className="flex gap-1 text-gold">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star key={s} className="h-3 w-3 fill-gold" aria-hidden />
                ))}
              </div>
              <p className="text-sm italic text-white/65">&ldquo;{t.quote}&rdquo;</p>
              <p className="text-[11px] uppercase tracking-[0.24em] text-white/40">{t.name} · {t.vehicle}</p>
            </div>
          ))}
        </Marquee>
      </section>

      <AnimatePresence>
        {video && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-carbon/90 p-4 backdrop-blur-lg"
            role="dialog"
            aria-modal="true"
            aria-label="Video testimonial"
            onClick={() => setVideo(null)}
          >
            <button
              onClick={() => setVideo(null)}
              className="absolute right-6 top-6 flex h-12 w-12 items-center justify-center border border-white/20 text-white hover:border-gold hover:text-gold"
              aria-label="Close video"
            >
              <X className="h-5 w-5" aria-hidden />
            </button>
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.4 }}
              onClick={(e) => e.stopPropagation()}
              className={cn("relative w-full max-w-3xl overflow-hidden border border-gold/30 bg-black")}
            >
              <div className="relative aspect-video">
                {/* eslint-disable-next-line @next/next/no-img-element -- dynamic lookup for modal background */}
                <img
                  src={VIDEOS.find((v) => v.id === video)?.thumb}
                  alt=""
                  className="h-full w-full object-cover opacity-80"
                />
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 text-center">
                  <span className="flex h-20 w-20 items-center justify-center rounded-full border border-gold bg-gold/15 text-gold">
                    <Play className="ml-1 h-8 w-8 fill-current" aria-hidden />
                  </span>
                  <p className="px-6 font-heading text-xl text-white md:text-2xl">
                    &ldquo;{VIDEOS.find((v) => v.id === video)?.quote}&rdquo;
                  </p>
                  <p className="text-sm text-white/60">{VIDEOS.find((v) => v.id === video)?.name}</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <CTA />
    </>
  );
}
