"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Scale, X, Plus, Trophy } from "lucide-react";
import { vehicles } from "@/data/vehicles";
import { useCompare, CompareProvider } from "@/lib/compare";
import { PageHero } from "@/components/page-hero";
import { formatPrice, formatNumber } from "@/lib/utils";
import { Select } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { CTA } from "@/components/sections/cta";

const ROWS: { label: string; get: (v: (typeof vehicles)[number]) => string }[] = [
  { label: "Category", get: (v) => v.category },
  { label: "Year", get: (v) => String(v.year) },
  { label: "Price", get: (v) => formatPrice(v.price) },
  { label: "Engine", get: (v) => v.engine },
  { label: "Horsepower", get: (v) => `${v.horsepower} HP` },
  { label: "Torque", get: (v) => `${formatNumber(v.torque)} Nm` },
  { label: "0–100 km/h", get: (v) => `${v.acceleration}s` },
  { label: "Top speed", get: (v) => `${v.topSpeed} km/h` },
  { label: "Drivetrain", get: (v) => v.drivetrain },
  { label: "Transmission", get: (v) => v.transmission },
  { label: "Fuel", get: (v) => v.fuel },
  { label: "Seats", get: (v) => String(v.seats) },
  { label: "Mileage", get: (v) => `${formatNumber(v.mileage)} mi` },
];

function CompareContent() {
  const { vehicles: selected, toggle, clear } = useCompare();
  const [showPicker, setShowPicker] = useState(false);
  const available = vehicles.filter((v) => !selected.some((s) => s.slug === v.slug));

  const fastest = useMemo(
    () =>
      selected.length
        ? selected.reduce((a, b) => (a.acceleration < b.acceleration ? a : b))
        : null,
    [selected]
  );

  const strongest = useMemo(
    () =>
      selected.length
        ? selected.reduce((a, b) => (a.horsepower > b.horsepower ? a : b))
        : null,
    [selected]
  );

  return (
    <>
      <PageHero
        eyebrow="Side by side"
        title="Compare Cars"
        description="Two or three vehicles, one screen. Compare performance, engineering and specification before you decide."
        image="/images/vehicles/sports-car-front.jpg"
        crumb="Compare Cars"
      />

      <section className="relative py-20">
        <div className="container-lux">
          {selected.length === 0 ? (
            <div className="border border-dashed border-white/15 py-24 text-center">
              <Scale className="mx-auto h-10 w-10 text-gold" aria-hidden />
              <h2 className="mt-6 font-display text-5xl uppercase text-white">Nothing to compare yet</h2>
              <p className="mx-auto mt-3 max-w-md text-sm text-white/50">
                Choose up to three vehicles from the inventory — or pick from the atelier below.
              </p>
              <div className="mx-auto mt-8 max-w-2xl">
                <Select aria-label="Add a vehicle to compare" value="" onChange={(e) => e.target.value && toggle(e.target.value)}>
                  <option value="">Select a vehicle to add…</option>
                  {vehicles.map((v) => (
                    <option key={v.slug} value={v.slug}>
                      {v.brand} {v.name} — {formatPrice(v.price)}
                    </option>
                  ))}
                </Select>
              </div>
            </div>
          ) : (
            <>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[640px] border-collapse">
                  <caption className="sr-only">Vehicle comparison table</caption>
                  <thead>
                    <tr>
                      <th scope="col" className="w-40 p-3 text-left align-bottom">
                        <button onClick={clear} className="text-[11px] uppercase tracking-[0.24em] text-white/40 hover:text-gold">
                          Clear all
                        </button>
                      </th>
                      {selected.map((v) => (
                        <th key={v.slug} scope="col" className="border border-white/10 bg-carbon p-0 align-top">
                          <div className="relative">
                            <Link href={`/inventory/${v.slug}`} className="block">
                              <div className="relative aspect-[16/10] overflow-hidden">
                                <Image src={v.image} alt={v.name} fill sizes="(max-width: 640px) 50vw, 25vw" loading="lazy" className="object-cover" />
                                <div className="absolute inset-0 bg-gradient-to-t from-carbon/70 to-transparent" />
                              </div>
                              <p className="px-5 pb-2 pt-3 text-[10px] uppercase tracking-[0.26em] text-white/40">{v.brand}</p>
                              <h3 className="px-5 pb-4 font-heading text-lg font-semibold text-white">{v.name}</h3>
                            </Link>
                            <button
                              onClick={() => toggle(v.slug)}
                              aria-label={`Remove ${v.name}`}
                              className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center border border-white/20 bg-carbon/60 text-white/70 backdrop-blur-sm hover:border-accent hover:text-accent"
                            >
                              <X className="h-4 w-4" aria-hidden />
                            </button>
                          </div>
                        </th>
                      ))}
                      {selected.length < 3 && (
                        <th scope="col" className="w-44 border border-dashed border-white/10 p-4 align-top">
                          <button
                            onClick={() => setShowPicker((v) => !v)}
                            className="flex h-full min-h-[160px] w-full flex-col items-center justify-center gap-3 border border-white/10 text-white/40 transition-colors hover:border-gold hover:text-gold"
                          >
                            <Plus className="h-6 w-6" aria-hidden />
                            <span className="text-[10px] uppercase tracking-[0.24em]">Add vehicle</span>
                          </button>
                        </th>
                      )}
                    </tr>
                  </thead>
                  <tbody>
                    {ROWS.map((row) => {
                      const values = selected.map(row.get);
                      return (
                        <tr key={row.label} className="group">
                          <th scope="row" className="border border-white/10 bg-carbon/60 p-4 text-left text-[10px] uppercase tracking-[0.24em] text-white/45">
                            {row.label}
                          </th>
                          {values.map((val, i) => {
                            const isWinner =
                              row.label === "0–100 km/h"
                                ? val === row.get(fastest!)
                                : row.label === "Horsepower"
                                  ? val === row.get(strongest!)
                                  : false;
                            return (
                              <td
                                key={i}
                                className="border border-white/10 bg-carbon p-4 text-center font-heading text-base font-semibold text-white"
                              >
                                {isWinner && <Trophy className="mx-auto mb-1 h-3.5 w-3.5 text-gold" aria-label="Best in category" />}
                                {val}
                              </td>
                            );
                          })}
                          {selected.length < 3 && <td className="border border-dashed border-white/10" />}
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              <AnimatePresence>
                {showPicker && selected.length < 3 && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                      {available.slice(0, 8).map((v) => (
                        <button
                          key={v.slug}
                          onClick={() => toggle(v.slug)}
                          className="group flex items-center gap-3 border border-white/10 p-3 text-left transition-colors hover:border-gold/50"
                        >
                          <Image src={v.image} alt="" width={80} height={56} className="h-14 w-20 shrink-0 object-cover" loading="lazy" />
                          <span>
                            <span className="block text-sm font-medium text-white group-hover:text-gold">{v.name}</span>
                            <span className="block text-xs text-white/45">{v.brand} · {formatPrice(v.price)}</span>
                          </span>
                        </button>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="mt-10 flex flex-wrap items-center justify-between gap-4">
                <p className="text-sm text-white/45">
                  <span className="text-gold">{selected.length}</span> of 3 vehicles selected
                </p>
                <Button variant="outline" onClick={clear}>
                  Start Over
                </Button>
              </div>
            </>
          )}
        </div>
      </section>

      <section className="relative pb-24">
        <div className="container-lux">
          <Link
            href="/inventory"
            className="group inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.26em] text-white/60 transition-colors hover:text-gold"
          >
            Browse the full inventory
            <ArrowRight className="h-4 w-4 text-gold transition-transform group-hover:translate-x-1" aria-hidden />
          </Link>
        </div>
      </section>

      <CTA />
    </>
  );
}

export default function ComparePage() {
  return (
    <CompareProvider>
      <CompareContent />
    </CompareProvider>
  );
}
