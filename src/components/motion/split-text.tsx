"use client";

import { useReducedMotion } from "framer-motion";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

const EASE = [0.22, 1, 0.36, 1] as const;

export function SplitText({
  text,
  className,
  as: Tag = "span",
  delay = 0,
  stagger = 0.045,
}: {
  text: string;
  className?: string;
  as?: "h1" | "h2" | "h3" | "span" | "p";
  delay?: number;
  stagger?: number;
}) {
  const reduce = useReducedMotion();

  const words = text.split(" ");

  const container = {
    hidden: {},
    visible: {
      transition: { staggerChildren: stagger, delayChildren: delay },
    },
  };

  const word = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.012 } },
  };

  const letter = {
    hidden: { y: "115%", opacity: 0, rotate: 4 },
    visible: {
      y: "0%",
      opacity: 1,
      rotate: 0,
      transition: { duration: 0.75, ease: EASE },
    },
  };

  if (reduce) {
    return <Tag className={className}>{text}</Tag>;
  }

  return (
    <motion.span
      variants={container}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-12% 0px" }}
      className={cn("inline-block", className)}
      aria-label={text}
      role="text"
    >
      {words.map((w, wi) => (
        <motion.span
          key={wi}
          variants={word}
          aria-hidden
          className="inline-block overflow-hidden align-bottom"
        >
          <motion.span variants={letter} className="inline-block will-change-transform">
            {w}
          </motion.span>
          {wi < words.length - 1 ? "\u00A0" : ""}
        </motion.span>
      ))}
    </motion.span>
  );
}
