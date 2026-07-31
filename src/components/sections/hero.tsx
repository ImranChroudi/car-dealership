"use client";

import Link from "next/link";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ChevronDown } from "lucide-react";
import { Counter } from "@/components/motion/counter";
import { Magnetic } from "@/components/motion/magnetic";
import { scrollToId } from "@/lib/scroll";

const STATS = [
  { value: 500, suffix: "+", label: "Luxury Vehicles" },
  { value: 20, suffix: "+", label: "Years Experience" },
  { value: 98, suffix: "%", label: "Customer Satisfaction" },
  { value: 15000, suffix: "+", label: "Cars Sold" },
];

export function Hero() {
  const reduce = useReducedMotion();

  return (
    <section className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden">
      <div className="absolute inset-0" aria-hidden>
        <Image
          src="/images/hero/hero-main.jpg"
          alt=""
          fill
          sizes="100vw"
          priority
          className="object-cover"
        />
        <motion.div
          className="absolute inset-0 bg-gradient-to-t from-carbon via-carbon/45 to-carbon/30"
          animate={{ opacity: [0.85, 1, 0.9] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-carbon/70 via-transparent to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-carbon to-transparent" />
      </div>

      <div className="pointer-events-none absolute inset-0 flex items-start justify-center pt-36" aria-hidden>
        <motion.p
          initial={reduce ? false : { opacity: 0, letterSpacing: "0.6em" }}
          animate={{ opacity: 0.35, letterSpacing: "0.5em" }}
          transition={{ delay: 1.2, duration: 2 }}
          className="text-center text-[10px] uppercase tracking-[0.5em] text-white"
        >
          Est. 2005 · New York · Dubai · London
        </motion.p>
      </div>

      <div className="container-lux relative z-10 pb-16 pt-40">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="mb-8 flex items-center gap-4"
        >
          <span className="h-px w-14 bg-gold" aria-hidden />
          <span className="eyebrow">The AURUM Automotive Atelier</span>
        </motion.div>

        <h1 className="font-display uppercase leading-[0.85] tracking-wide">
          <span className="block overflow-hidden">
            <motion.span
              initial={reduce ? false : { y: "110%" }}
              animate={{ y: 0 }}
              transition={{ delay: 0.6, duration: 1, ease: [0.22, 1, 0.36, 1] }}
              className="block text-[clamp(4rem,14vw,12rem)] text-white"
            >
              Drive Excellence
            </motion.span>
          </span>
          <span className="block overflow-hidden">
            <motion.span
              initial={reduce ? false : { y: "110%" }}
              animate={{ y: 0 }}
              transition={{ delay: 0.75, duration: 1, ease: [0.22, 1, 0.36, 1] }}
              className="block text-[clamp(4rem,14vw,12rem)]"
            >
              <span className="text-outline">Own</span>{" "}
              <span className="text-gold-gradient">Perfection</span>
            </motion.span>
          </span>
        </h1>

        <motion.p
          initial={reduce ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.9 }}
          className="mt-8 max-w-xl text-base leading-relaxed text-white/65 md:text-lg"
        >
          Discover a collection of exceptional vehicles designed for those who
          demand the extraordinary.
        </motion.p>

        <motion.div
          initial={reduce ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.15, duration: 0.9 }}
          className="mt-10 flex flex-wrap items-center gap-4"
        >
          <Magnetic>
            <Link
              href="/inventory"
              className="group inline-flex h-14 items-center gap-3 bg-gold px-9 text-xs font-semibold uppercase tracking-[0.24em] text-primary transition-all hover:bg-gold-light"
            >
              Browse Inventory
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
            </Link>
          </Magnetic>
          <Magnetic>
            <Link
              href="/book-test-drive"
              className="inline-flex h-14 items-center gap-3 border border-white/25 px-9 text-xs uppercase tracking-[0.24em] text-white transition-all hover:border-gold hover:text-gold"
            >
              Book Test Drive
            </Link>
          </Magnetic>
        </motion.div>

        <motion.div
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4, duration: 1 }}
          className="mt-16 grid max-w-3xl grid-cols-2 gap-px overflow-hidden border border-white/10 bg-white/10 sm:grid-cols-4"
        >
          {STATS.map((s) => (
            <div key={s.label} className="bg-carbon/70 px-6 py-5 backdrop-blur-sm">
              <p className="font-display text-4xl text-gold">
                <Counter to={s.value} suffix={s.suffix} />
              </p>
              <p className="mt-1 text-[10px] uppercase tracking-[0.22em] text-white/45">
                {s.label}
              </p>
            </div>
          ))}
        </motion.div>
      </div>

      <button
        onClick={() => scrollToId("#featured")}
        className="absolute bottom-8 right-8 z-10 hidden flex-col items-center gap-3 text-[10px] uppercase tracking-[0.3em] text-white/50 transition-colors hover:text-gold md:flex"
        aria-label="Scroll to featured vehicles"
      >
        Scroll
        <span className="flex h-10 w-6 justify-center rounded-full border border-white/25 pt-1.5">
          <span className="h-2 w-1 animate-scroll-cue rounded-full bg-gold" aria-hidden />
        </span>
        <ChevronDown className="sr-only" aria-hidden />
      </button>
    </section>
  );
}
