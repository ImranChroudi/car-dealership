"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { motion, useReducedMotion, useMotionValue, useSpring } from "framer-motion";

function subscribeFinePointer(callback: () => void) {
  const mql = window.matchMedia("(pointer: fine)");
  mql.addEventListener("change", callback);
  return () => mql.removeEventListener("change", callback);
}

function getFinePointer() {
  return window.matchMedia("(pointer: fine)").matches;
}

export function LuxuryCursor() {
  const reduce = useReducedMotion();
  const fine = useSyncExternalStore(
    subscribeFinePointer,
    getFinePointer,
    () => false
  );
  const [hovering, setHovering] = useState(false);
  const [label, setLabel] = useState("");
  const [visible, setVisible] = useState(false);

  const dotX = useMotionValue(-100);
  const dotY = useMotionValue(-100);
  const ringX = useSpring(dotX, { stiffness: 300, damping: 30, mass: 0.6 });
  const ringY = useSpring(dotY, { stiffness: 300, damping: 30, mass: 0.6 });

  useEffect(() => {
    if (!fine || reduce) return;
    document.body.classList.add("has-lux-cursor");

    const onMove = (e: MouseEvent) => {
      dotX.set(e.clientX);
      dotY.set(e.clientY);
      setVisible(true);
      const target = (e.target as HTMLElement).closest<HTMLElement>("[data-cursor]");
      if (target) {
        setHovering(true);
        setLabel(target.dataset.cursor ?? "View");
      } else {
        setHovering(false);
      }
    };
    const onLeave = () => setVisible(false);

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      document.body.classList.remove("has-lux-cursor");
    };
  }, [fine, reduce, dotX, dotY]);

  if (!fine || reduce) return null;

  return (
    <>
      <motion.div
        className={`lux-cursor${hovering ? " is-hover" : ""}`}
        style={{ x: ringX, y: ringY, translateX: "-50%", translateY: "-50%", opacity: visible ? 1 : 0 }}
        animate={{ scale: 1 }}
      >
        <span className="lux-cursor-label">{label}</span>
      </motion.div>
      <motion.div
        className="lux-cursor-dot"
        style={{ x: dotX, y: dotY, translateX: "-50%", translateY: "-50%", opacity: visible ? 1 : 0 }}
      />
    </>
  );
}
