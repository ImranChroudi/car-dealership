"use client";

import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { X, ArrowRight, Scale } from "lucide-react";
import { useCompare } from "@/lib/compare";

export function CompareBar() {
  const { vehicles, toggle, clear } = useCompare();
  const visible = vehicles.length > 0;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 120, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 120, opacity: 0 }}
          transition={{ type: "spring", stiffness: 260, damping: 28 }}
          className="fixed bottom-6 left-1/2 z-40 w-[calc(100%-2rem)] max-w-3xl -translate-x-1/2"
          role="region"
          aria-label="Compare bar"
        >
          <div className="glass flex flex-wrap items-center gap-4 border border-gold/25 p-4 shadow-[0_20px_60px_-20px_rgba(0,0,0,0.8)]">
            <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.26em] text-white/50">
              <Scale className="h-4 w-4 text-gold" aria-hidden />
              <span className="hidden sm:inline">Compare</span>
            </div>
            <div className="flex flex-1 flex-wrap items-center gap-2">
              {vehicles.map((v) => (
                <span
                  key={v.slug}
                  className="flex items-center gap-2 border border-white/15 bg-carbon/60 px-3 py-1.5 text-xs text-white/80"
                >
                  {v.brand} {v.name}
                  <button
                    onClick={() => toggle(v.slug)}
                    aria-label={`Remove ${v.name} from comparison`}
                    className="text-white/40 transition-colors hover:text-accent"
                  >
                    <X className="h-3.5 w-3.5" aria-hidden />
                  </button>
                </span>
              ))}
              {Array.from({ length: 3 - vehicles.length }).map((_, i) => (
                <span
                  key={i}
                  className="border border-dashed border-white/15 px-3 py-1.5 text-xs text-white/25"
                >
                  Select vehicle
                </span>
              ))}
            </div>
            <div className="flex items-center gap-3">
              {vehicles.length >= 2 && (
                <Link
                  href="/compare"
                  className="group flex h-11 items-center gap-2 bg-gold px-6 text-[11px] font-semibold uppercase tracking-[0.22em] text-primary transition-colors hover:bg-gold-light"
                >
                  Compare
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
                </Link>
              )}
              <button
                onClick={clear}
                className="text-[10px] uppercase tracking-[0.24em] text-white/40 transition-colors hover:text-white"
              >
                Clear
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
