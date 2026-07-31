"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { motion, useMotionValue, useSpring, useReducedMotion } from "framer-motion";
import { Rotate3d, Expand, ZoomIn, ZoomOut } from "lucide-react";
import { cn } from "@/lib/utils";

export function VehicleGallery({
  images,
  title,
}: {
  images: string[];
  title: string;
}) {
  const [active, setActive] = useState(0);
  const [mode, setMode] = useState<"gallery" | "360">("gallery");
  const [zoom, setZoom] = useState(1);
  const reduce = useReducedMotion();

  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const springX = useSpring(rotateY, { stiffness: 120, damping: 16 });
  const springY = useSpring(rotateX, { stiffness: 120, damping: 16 });
  const dragRef = useRef<HTMLDivElement>(null);

  return (
    <div>
      <div
        ref={dragRef}
        className="relative overflow-hidden border border-white/10 bg-carbon"
        data-cursor={mode === "360" ? "Drag to rotate" : "View"}
      >
        <motion.div
          className="relative aspect-[16/10] md:aspect-[21/10]"
          style={
            mode === "360" && !reduce
              ? {
                  rotateX: springY,
                  rotateY: springX,
                  transformStyle: "preserve-3d",
                  scale: zoom,
                }
              : { scale: zoom }
          }
          onMouseMove={(e) => {
            if (mode !== "360" || reduce) return;
            const rect = dragRef.current?.getBoundingClientRect();
            if (!rect) return;
            const px = (e.clientX - rect.left) / rect.width - 0.5;
            const py = (e.clientY - rect.top) / rect.height - 0.5;
            rotateY.set(px * 22);
            rotateX.set(py * -14);
          }}
          onMouseLeave={() => {
            if (mode !== "360") return;
            rotateY.set(0);
            rotateX.set(0);
          }}
        >
          <motion.img
            key={active}
            src={images[active]}
            alt={`${title} — view ${active + 1}`}
            initial={reduce ? false : { opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="h-full w-full object-cover"
            loading={active === 0 ? "eager" : "lazy"}
            decoding="async"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-carbon/60 via-transparent to-carbon/20" />

          {mode === "360" && (
            <motion.img
              key={`f-${active}`}
              src={images[active]}
              alt=""
              aria-hidden
              initial={reduce ? false : { opacity: 0 }}
              animate={{ opacity: 0.55 }}
              className="absolute inset-0 h-full w-full object-cover"
              style={{ filter: "blur(30px) saturate(1.4)" }}
            />
          )}

          <div className="absolute left-6 top-6 flex gap-2">
            <button
              onClick={() => setMode(mode === "360" ? "gallery" : "360")}
              className={cn(
                "flex items-center gap-2 border px-4 py-2 text-[10px] uppercase tracking-[0.24em] backdrop-blur-md transition-colors",
                mode === "360"
                  ? "border-gold bg-gold text-primary"
                  : "border-white/20 bg-carbon/50 text-white hover:border-gold hover:text-gold"
              )}
              aria-pressed={mode === "360"}
            >
              <Rotate3d className="h-3.5 w-3.5" aria-hidden />
              360° View
            </button>
            {mode === "360" && (
              <div className="flex border border-white/20 bg-carbon/50 backdrop-blur-md">
                <button
                  onClick={() => setZoom((z) => Math.min(z + 0.2, 2))}
                  aria-label="Zoom in"
                  className="px-3 text-white/80 hover:text-gold"
                >
                  <ZoomIn className="h-4 w-4" aria-hidden />
                </button>
                <button
                  onClick={() => setZoom((z) => Math.max(z - 0.2, 0.6))}
                  aria-label="Zoom out"
                  className="px-3 text-white/80 hover:text-gold"
                >
                  <ZoomOut className="h-4 w-4" aria-hidden />
                </button>
              </div>
            )}
          </div>

          <div className="absolute bottom-6 right-6 flex items-center gap-2 text-[10px] uppercase tracking-[0.26em] text-white/60">
            <Expand className="h-3.5 w-3.5 text-gold" aria-hidden />
            {mode === "360" ? "Move to rotate" : "View gallery"}
          </div>
        </motion.div>
      </div>

      <div className="mt-3 grid grid-cols-5 gap-3">
        {images.map((img, i) => (
          <button
            key={img}
            onClick={() => {
              setActive(i);
              rotateY.set(0);
              rotateX.set(0);
            }}
            aria-label={`Show view ${i + 1}`}
            aria-current={i === active}
            className={cn(
              "relative aspect-[16/10] overflow-hidden border transition-colors",
              i === active ? "border-gold" : "border-white/10 hover:border-white/40"
            )}
          >
            <Image
              src={img}
              alt=""
              aria-hidden
              fill
              sizes="20vw"
              loading="lazy"
              className="object-cover"
            />
          </button>
        ))}
      </div>
    </div>
  );
}
