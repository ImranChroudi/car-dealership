"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Heart, Rotate3d, Scale, Gauge, Zap, Fuel } from "lucide-react";
import { useState } from "react";
import type { Vehicle } from "@/data/vehicles";
import { formatPrice, formatNumber, cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Tilt } from "@/components/motion/tilt";

export function VehicleCard({
  vehicle,
  index = 0,
  compact = false,
}: {
  vehicle: Vehicle;
  index?: number;
  compact?: boolean;
}) {
  const [fav, setFav] = useState(false);
  const [compared, setCompared] = useState(false);

  const specs = [
    { icon: Gauge, label: `${vehicle.horsepower} HP` },
    { icon: Zap, label: `${vehicle.acceleration}s 0-100` },
    { icon: Fuel, label: vehicle.fuel },
  ];

  return (
    <Tilt max={6} className="group h-full">
      <article
        className="relative flex h-full flex-col overflow-hidden border border-white/10 bg-white/[0.02] transition-colors duration-500 group-hover:border-gold/40"
        aria-label={`${vehicle.brand} ${vehicle.name}`}
      >
        <div className="relative overflow-hidden" data-cursor="View">
          <Link
            href={`/inventory/${vehicle.slug}`}
            className="block aspect-[4/3] overflow-hidden"
            aria-label={`View ${vehicle.brand} ${vehicle.name}`}
          >
            <motion.img
              src={vehicle.image}
              alt={`${vehicle.brand} ${vehicle.name}`}
              loading={index < 3 ? "eager" : "lazy"}
              decoding="async"
              className="h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-110"
            />
          </Link>

          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-carbon/80 via-transparent to-transparent opacity-70 transition-opacity group-hover:opacity-40" />

          {vehicle.badge && (
            <Badge variant="gold" className="absolute left-4 top-4">
              {vehicle.badge}
            </Badge>
          )}

          <div className="absolute right-3 top-3 flex flex-col gap-2">
            <button
              onClick={() => setFav((v) => !v)}
              aria-label={fav ? "Remove from favorites" : "Add to favorites"}
              aria-pressed={fav}
              className={cn(
                "flex h-10 w-10 items-center justify-center border backdrop-blur-md transition-all",
                fav
                  ? "border-accent bg-accent text-white"
                  : "border-white/20 bg-carbon/40 text-white hover:border-gold hover:text-gold"
              )}
            >
              <Heart className={cn("h-4 w-4", fav && "fill-current")} />
            </button>
            <button
              onClick={() => setCompared((v) => !v)}
              aria-label={compared ? "Remove from compare" : "Add to compare"}
              aria-pressed={compared}
              className={cn(
                "flex h-10 w-10 items-center justify-center border backdrop-blur-md transition-all",
                compared
                  ? "border-gold bg-gold text-primary"
                  : "border-white/20 bg-carbon/40 text-white hover:border-gold hover:text-gold"
              )}
            >
              <Scale className="h-4 w-4" />
            </button>
          </div>

          <Link
            href={`/inventory/${vehicle.slug}`}
            className="absolute bottom-4 left-4 flex items-center gap-2 text-[10px] uppercase tracking-[0.28em] text-white/90"
          >
            <Rotate3d className="h-4 w-4 text-gold" />
            Quick View · 360°
          </Link>
        </div>

        <div className="flex flex-1 flex-col p-6">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-[10px] uppercase tracking-[0.3em] text-white/40">
                {vehicle.brand} · {vehicle.year}
              </p>
              <h3 className="mt-1.5 font-heading text-xl font-semibold text-white">
                {vehicle.name}
              </h3>
            </div>
            <p className="font-display text-2xl text-gold">{formatPrice(vehicle.price)}</p>
          </div>

          {!compact && (
            <div className="mt-5 grid grid-cols-3 gap-2 border-y border-white/10 py-4">
              {specs.map(({ icon: Icon, label }) => (
                <div key={label} className="flex flex-col items-center gap-1.5 text-center">
                  <Icon className="h-4 w-4 text-gold" aria-hidden />
                  <span className="text-[11px] font-medium text-white/70">{label}</span>
                </div>
              ))}
            </div>
          )}

          <div className="mt-5 flex items-center justify-between text-[11px] text-white/45">
            <span className="uppercase tracking-wider">{vehicle.transmission}</span>
            <span className="uppercase tracking-wider">
              {formatNumber(vehicle.mileage)} mi
            </span>
            <span className="uppercase tracking-wider">{vehicle.drivetrain}</span>
          </div>

          <div className="mt-5 flex gap-2.5 pt-1">
            <Link
              href={`/inventory/${vehicle.slug}`}
              className="flex h-11 flex-1 items-center justify-center border border-white/20 text-[10px] uppercase tracking-[0.24em] text-white transition-all hover:border-gold hover:text-gold"
            >
              Details
            </Link>
            <Link
              href={`/book-test-drive?vehicle=${vehicle.slug}`}
              className="flex h-11 flex-1 items-center justify-center bg-gold text-[10px] uppercase tracking-[0.24em] text-primary transition-colors hover:bg-gold-light"
            >
              Test Drive
            </Link>
          </div>
        </div>
      </article>
    </Tilt>
  );
}
