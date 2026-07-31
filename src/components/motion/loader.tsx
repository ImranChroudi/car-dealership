"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

export function LuxuryLoader() {
  const [count, setCount] = useState(0);
  const [done, setDone] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce) {
      setTimeout(() => setDone(true), 100);
      return;
    }
    let v = 0;
    const interval = setInterval(() => {
      v += Math.random() * 14 + 4;
      if (v >= 100) {
        v = 100;
        clearInterval(interval);
        setTimeout(() => setDone(true), 500);
      }
      setCount(Math.floor(v));
    }, 130);
    return () => clearInterval(interval);
  }, [reduce]);

  const display = reduce === true ? 100 : count;

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-carbon"
          exit={{ y: "-100%", transition: { duration: 0.9, ease: [0.76, 0, 0.24, 1] } }}
          aria-hidden
        >
          <div className="relative flex flex-col items-center">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="eyebrow mb-6"
            >
              AURUM — Automotive Atelier
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, letterSpacing: "0.2em" }}
              animate={{ opacity: 1, letterSpacing: "0.35em" }}
              transition={{ delay: 0.1, duration: 1 }}
              className="font-display text-5xl text-white md:text-7xl"
            >
              AURUM
            </motion.h1>
            <div className="relative mt-10 h-px w-64 overflow-hidden bg-white/10">
              <motion.div
                className="absolute inset-y-0 left-0 bg-gold"
                initial={{ width: "0%" }}
                animate={{ width: `${display}%` }}
                transition={{ ease: "easeOut", duration: 0.2 }}
              />
            </div>
            <div className="mt-6 flex w-64 items-center justify-between">
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-[10px] uppercase tracking-[0.3em] text-white/40"
              >
                Curating excellence
              </motion.span>
              <span className="font-display text-2xl text-gold">{display}%</span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
