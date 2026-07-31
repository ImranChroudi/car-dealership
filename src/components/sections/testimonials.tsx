"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Star, ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";
import { testimonials } from "@/data/testimonials";
import { cn } from "@/lib/utils";

export function TestimonialShowcase({ limit }: { limit?: number }) {
  const items = testimonials.filter((t) => (limit ? t.featured : true));
  const [index, setIndex] = useState(0);
  const [dir, setDir] = useState(1);
  const reduce = useReducedMotion();
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  const go = useCallback(
    (next: number) => {
      setDir(next > index || (index === items.length - 1 && next === 0) ? 1 : -1);
      setIndex(((next % items.length) + items.length) % items.length);
    },
    [index, items.length]
  );

  useEffect(() => {
    timer.current = setInterval(() => go(index + 1), 7000);
    return () => {
      if (timer.current) clearInterval(timer.current);
    };
  }, [index, go]);

  const t = items[index];

  return (
    <div className="relative">
      <AnimatePresence mode="wait" custom={dir}>
        <motion.figure
          key={index}
          custom={dir}
          initial={reduce ? false : { opacity: 0, x: dir * 60 }}
          animate={{ opacity: 1, x: 0 }}
          exit={reduce ? undefined : { opacity: 0, x: dir * -60 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="glass relative flex flex-col gap-8 p-10 md:p-14"
        >
          <div className="flex items-center justify-between">
            <div className="flex gap-1" aria-label={`${t.rating} out of 5 stars`}>
              {Array.from({ length: t.rating }).map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-gold text-gold" aria-hidden />
              ))}
            </div>
            <span className="text-[10px] uppercase tracking-[0.28em] text-white/35">
              Verified client · {t.location}
            </span>
          </div>

          <blockquote className="text-xl leading-relaxed text-white/85 md:text-2xl">
            &ldquo;{t.quote}&rdquo;
          </blockquote>

          <figcaption className="flex items-center gap-4">
            <span className="flex h-14 w-14 items-center justify-center rounded-full border border-gold/50 bg-gold/10 font-heading text-sm font-semibold text-gold">
              {t.initials}
            </span>
            <div>
              <p className="font-heading font-semibold text-white">{t.name}</p>
              <p className="text-sm text-white/45">{t.role}</p>
            </div>
            <div className="ml-auto text-right">
              <p className="text-[10px] uppercase tracking-[0.24em] text-white/35">Vehicle</p>
              <p className="text-sm text-gold">{t.vehicle}</p>
            </div>
          </figcaption>
        </motion.figure>
      </AnimatePresence>

      <div className="mt-8 flex items-center justify-between">
        <div className="flex items-center gap-2" role="tablist" aria-label="Testimonial navigation">
          {items.map((_, i) => (
            <button
              key={i}
              role="tab"
              aria-selected={i === index}
              aria-label={`Show testimonial ${i + 1}`}
              onClick={() => go(i)}
              className={cn(
                "h-1 transition-all duration-400",
                i === index ? "w-10 bg-gold" : "w-4 bg-white/20 hover:bg-white/40"
              )}
            />
          ))}
        </div>
        <div className="flex gap-3">
          <button
            onClick={() => go(index - 1)}
            aria-label="Previous testimonial"
            className="flex h-12 w-12 items-center justify-center border border-white/20 text-white/70 transition-all hover:border-gold hover:text-gold"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden />
          </button>
          <button
            onClick={() => go(index + 1)}
            aria-label="Next testimonial"
            className="flex h-12 w-12 items-center justify-center border border-white/20 text-white/70 transition-all hover:border-gold hover:text-gold"
          >
            <ChevronRight className="h-4 w-4" aria-hidden />
          </button>
        </div>
      </div>

      <Link
        href="/testimonials"
        className="group mt-10 inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.28em] text-white/60 transition-colors hover:text-gold"
      >
        Read all stories
        <ArrowRight className="h-4 w-4 text-gold transition-transform group-hover:translate-x-1" aria-hidden />
      </Link>
    </div>
  );
}
