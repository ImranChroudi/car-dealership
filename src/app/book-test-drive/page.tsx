"use client";

import { useEffect, useMemo, useState, use } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Check, CalendarCheck, ChevronRight, PartyPopper } from "lucide-react";
import { vehicles } from "@/data/vehicles";
import { locations } from "@/data/content";
import { PageHero } from "@/components/page-hero";
import { Input, Label } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const TIMES = ["09:00", "10:30", "12:00", "14:00", "15:30", "17:00", "18:30"];

function upcomingDates() {
  const dates: { iso: string; label: string; full: string }[] = [];
  const now = new Date();
  for (let i = 1; i <= 10; i++) {
    const d = new Date(now);
    d.setDate(now.getDate() + i);
    const iso = d.toISOString().slice(0, 10);
    const label = d.toLocaleDateString("en-US", { weekday: "short" });
    const full = d.toLocaleDateString("en-US", { month: "short", day: "numeric" });
    dates.push({ iso, label, full });
  }
  return dates;
}

export default function BookTestDrivePage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const params = use(searchParams);
  const initialVehicle =
    typeof params.vehicle === "string" && vehicles.some((v) => v.slug === params.vehicle)
      ? params.vehicle
      : "";
  const [step, setStep] = useState(1);
  const [vehicle, setVehicle] = useState(initialVehicle);
  const [location, setLocation] = useState<string>(locations[0].id);
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [info, setInfo] = useState({ name: "", email: "", phone: "" });
  const [done, setDone] = useState(false);

  const dates = useMemo(() => upcomingDates(), []);
  const selected = vehicles.find((v) => v.slug === vehicle);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [step, done]);

  const canNext =
    step === 1 ? Boolean(vehicle) : step === 2 ? Boolean(location && date && time) : true;

  return (
    <>
      <PageHero
        eyebrow="Reserve your moment"
        title="Book Test Drive"
        description="Choose your vehicle, your atelier and your moment. We prepare everything before you arrive — including the route."
        image="/images/lifestyle/track-porsche.jpg"
        crumb="Book Test Drive"
      />

      <section className="relative py-20">
        <div className="container-lux max-w-5xl">
          <div className="mb-12 flex items-center justify-between">
            <ol className="flex flex-wrap items-center gap-2 text-[11px] uppercase tracking-[0.24em]" aria-label="Booking steps">
              {["Vehicle", "Details", "Confirm"].map((s, i) => (
                <li key={s} className="flex items-center gap-2">
                  <span className={step >= i + 1 ? "text-gold" : "text-white/35"} aria-current={step === i + 1 ? "step" : undefined}>
                    <span className="mr-1.5">{step >= i + 1 ? <Check className="inline h-3.5 w-3.5" aria-hidden /> : `0${i + 1}`}</span>
                    {s}
                  </span>
                  {i < 2 && <span className="h-px w-8 bg-white/15" aria-hidden />}
                </li>
              ))}
            </ol>
            <span className="text-sm text-white/40">
              Step {Math.min(step, 3)} of 3
            </span>
          </div>

          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div
                key="s1"
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -24 }}
                transition={{ duration: 0.4 }}
              >
                <h2 className="font-heading text-2xl font-semibold text-white">
                  <span className="eyebrow mb-2 block">Step 01</span>
                  Choose your vehicle
                </h2>
                <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {vehicles.map((v) => {
                    const isSel = v.slug === vehicle;
                    return (
                      <button
                        key={v.slug}
                        onClick={() => setVehicle(v.slug)}
                        aria-pressed={isSel}
                        className={cn(
                          "group relative overflow-hidden border text-left transition-all",
                          isSel
                            ? "border-gold ring-1 ring-gold"
                            : "border-white/10 hover:border-white/40"
                        )}
                      >
                        <div className="relative aspect-[16/10] overflow-hidden">
                          <Image src={v.image} alt={v.name} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" loading="lazy" className="object-cover transition-transform duration-[1200ms] group-hover:scale-[1.08]" />
                          <div className="absolute inset-0 bg-gradient-to-t from-carbon/80 to-transparent" />
                          {isSel && (
                            <span className="absolute right-3 top-3 flex h-7 w-7 items-center justify-center rounded-full bg-gold text-primary">
                              <Check className="h-4 w-4" aria-hidden />
                            </span>
                          )}
                        </div>
                        <div className="p-4">
                          <p className="text-[9px] uppercase tracking-[0.26em] text-white/40">{v.brand}</p>
                          <p className="mt-1 font-heading text-sm font-semibold text-white">{v.name}</p>
                          <p className="mt-0.5 text-xs text-white/45">
                            {v.horsepower} HP · {v.acceleration}s 0–100
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
                <div className="mt-10 flex justify-end">
                  <Button size="lg" onClick={() => setStep(2)} disabled={!canNext}>
                    Continue
                    <ChevronRight className="h-4 w-4" aria-hidden />
                  </Button>
                </div>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div
                key="s2"
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -24 }}
                transition={{ duration: 0.4 }}
              >
                <div className="grid gap-10 lg:grid-cols-2">
                  <div>
                    <h2 className="font-heading text-2xl font-semibold text-white">
                      <span className="eyebrow mb-2 block">Step 02</span>
                      Choose your atelier
                    </h2>
                    <div className="mt-8 space-y-3">
                      {locations.map((l) => (
                        <button
                          key={l.id}
                          onClick={() => setLocation(l.id)}
                          aria-pressed={location === l.id}
                          className={cn(
                            "flex w-full items-center justify-between border p-5 text-left transition-all",
                            location === l.id ? "border-gold bg-gold/[0.06]" : "border-white/10 hover:border-white/30"
                          )}
                        >
                          <div>
                            <p className="font-heading font-semibold text-white">{l.name}</p>
                            <p className="mt-1 text-sm text-white/50">{l.address}</p>
                          </div>
                          <span
                            className={cn(
                              "flex h-5 w-5 items-center justify-center rounded-full border",
                              location === l.id ? "border-gold bg-gold text-primary" : "border-white/30"
                            )}
                          >
                            {location === l.id && <Check className="h-3 w-3" aria-hidden />}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h2 className="font-heading text-2xl font-semibold text-white">
                      <span className="eyebrow mb-2 block">Step 03</span>
                      Pick your moment
                    </h2>
                    <div className="mt-8">
                      <Label className="mb-3 block">Date</Label>
                      <div className="grid grid-cols-5 gap-2">
                        {dates.map((d) => (
                          <button
                            key={d.iso}
                            onClick={() => setDate(d.iso)}
                            aria-pressed={date === d.iso}
                            className={cn(
                              "flex flex-col items-center gap-1 border py-3 transition-all",
                              date === d.iso
                                ? "border-gold bg-gold/10 text-gold"
                                : "border-white/10 text-white/60 hover:border-white/40"
                            )}
                          >
                            <span className="text-[10px] uppercase tracking-widest">{d.label}</span>
                            <span className="font-heading text-lg font-semibold">{d.full.split(" ")[1]}</span>
                          </button>
                        ))}
                      </div>
                    </div>
                    <div className="mt-8">
                      <Label className="mb-3 block">Time</Label>
                      <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
                        {TIMES.map((t) => (
                          <button
                            key={t}
                            onClick={() => setTime(t)}
                            aria-pressed={time === t}
                            className={cn(
                              "border py-3 text-sm transition-all",
                              time === t
                                ? "border-gold bg-gold/10 text-gold"
                                : "border-white/10 text-white/60 hover:border-white/40"
                            )}
                          >
                            {t}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-10 flex justify-between">
                  <Button variant="outline" onClick={() => setStep(1)}>
                    Back
                  </Button>
                  <Button size="lg" onClick={() => setStep(3)} disabled={!canNext}>
                    Continue
                    <ChevronRight className="h-4 w-4" aria-hidden />
                  </Button>
                </div>
              </motion.div>
            )}

            {step === 3 && !done && (
              <motion.div
                key="s3"
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -24 }}
                transition={{ duration: 0.4 }}
              >
                <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr]">
                  <div className="glass p-8">
                    <p className="eyebrow mb-2">Your booking</p>
                    {selected && (
                      <div className="mt-4 flex gap-4">
                        <Image src={selected.image} alt={selected.name} width={112} height={80} className="h-20 w-28 shrink-0 object-cover" />
                        <div>
                          <p className="font-heading text-lg font-semibold text-white">
                            {selected.brand} {selected.name}
                          </p>
                          <p className="text-sm text-white/50">
                            {selected.horsepower} HP · {selected.transmission}
                          </p>
                        </div>
                      </div>
                    )}
                    <dl className="mt-8 space-y-4 border-t border-white/10 pt-6 text-sm">
                      {[
                        ["Atelier", locations.find((l) => l.id === location)?.name ?? ""],
                        ["Date", date ? new Date(`${date}T00:00:00`).toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" }) : ""],
                        ["Time", `${time}`],
                      ].map(([k, v]) => (
                        <div key={k} className="flex justify-between gap-4">
                          <dt className="text-[10px] uppercase tracking-[0.26em] text-white/40">{k}</dt>
                          <dd className="text-right font-heading text-white">{v}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>

                  <div className="glass p-8">
                    <h2 className="font-heading text-xl font-semibold text-white">
                      <span className="eyebrow mb-2 block">Almost there</span>
                      Your details
                    </h2>
                    <form
                      className="mt-6 grid gap-5 sm:grid-cols-2"
                      onSubmit={(e) => {
                        e.preventDefault();
                        setDone(true);
                      }}
                    >
                      <div className="sm:col-span-2">
                        <Label htmlFor="bd-name" className="mb-2 block">Full name</Label>
                        <Input id="bd-name" required autoComplete="name" placeholder="Alexander Whitmore" value={info.name} onChange={(e) => setInfo({ ...info, name: e.target.value })} />
                      </div>
                      <div>
                        <Label htmlFor="bd-email" className="mb-2 block">Email</Label>
                        <Input id="bd-email" type="email" required autoComplete="email" placeholder="you@example.com" value={info.email} onChange={(e) => setInfo({ ...info, email: e.target.value })} />
                      </div>
                      <div>
                        <Label htmlFor="bd-phone" className="mb-2 block">Phone</Label>
                        <Input id="bd-phone" type="tel" required autoComplete="tel" placeholder="+1 (212) 555-0100" value={info.phone} onChange={(e) => setInfo({ ...info, phone: e.target.value })} />
                      </div>
                      <div className="sm:col-span-2">
                        <label className="flex items-start gap-3 text-sm text-white/60">
                          <input type="checkbox" required className="mt-1 h-4 w-4 accent-[#d4af37]" />
                          I understand the atelier will confirm this booking to arrange insurance cover and route preparation.
                        </label>
                      </div>
                      <div className="flex gap-4 sm:col-span-2">
                        <Button type="button" variant="outline" onClick={() => setStep(2)}>
                          Back
                        </Button>
                        <Button type="submit" size="lg" className="flex-1">
                          <CalendarCheck className="h-4 w-4" aria-hidden />
                          Confirm Test Drive
                        </Button>
                      </div>
                    </form>
                  </div>
                </div>
              </motion.div>
            )}

            {done && (
              <motion.div
                key="done"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="relative overflow-hidden border border-gold/30 bg-gradient-to-br from-gold/[0.08] to-transparent py-20 text-center"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 200, damping: 14, delay: 0.2 }}
                  className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-gold text-primary"
                >
                  <PartyPopper className="h-9 w-9" aria-hidden />
                </motion.div>
                <motion.h2
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  className="mt-8 font-display text-5xl uppercase text-white md:text-7xl"
                >
                  It&apos;s booked
                </motion.h2>
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.65 }}
                  className="mx-auto mt-5 max-w-md text-sm leading-relaxed text-white/55"
                >
                  {info.name.split(" ")[0] || "Friend"}, your {selected?.name} awaits at{" "}
                  {locations.find((l) => l.id === location)?.name} on{" "}
                  {date ? new Date(`${date}T00:00:00`).toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" }) : ""} at {time}.
                  A confirmation is on its way to {info.email || "your inbox"}.
                </motion.p>
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.85 }}
                  className="mt-10 flex flex-wrap items-center justify-center gap-4"
                >
                  <Link href="/inventory" className="inline-flex h-12 items-center gap-2 bg-gold px-8 text-xs font-semibold uppercase tracking-[0.24em] text-primary transition-colors hover:bg-gold-light">
                    Explore more vehicles
                  </Link>
                  <button onClick={() => { setDone(false); setStep(1); setVehicle(""); }} className="inline-flex h-12 items-center gap-2 border border-white/20 px-8 text-xs uppercase tracking-[0.24em] text-white transition-colors hover:border-gold hover:text-gold">
                    Book another
                  </button>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>
    </>
  );
}
