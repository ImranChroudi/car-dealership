"use client";

import { useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Upload, Check, Car, CalendarCheck, ImagePlus, X, Sparkles } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/motion/reveal";
import { Input, Label, Textarea } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { locations } from "@/data/content";
import { CTA } from "@/components/sections/cta";

type Photo = { name: string; preview: string };

function TradeInFlow() {
  const [step, setStep] = useState(1);
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [estimate, setEstimate] = useState<number | null>(null);
  const [estimating, setEstimating] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  function addFiles(files: FileList | null) {
    if (!files) return;
    const next = Array.from(files)
      .slice(0, 8 - photos.length)
      .map((f) => ({ name: f.name, preview: URL.createObjectURL(f) }));
    setPhotos((p) => [...p, ...next]);
  }

  function runEstimate() {
    setEstimating(true);
    setStep(3);
    setTimeout(() => {
      setEstimate(Math.round((60000 + Math.random() * 40000) / 500) * 500);
      setEstimating(false);
    }, 1800);
  }

  return (
    <div className="relative">
      <div className="mb-10 flex items-center justify-between">
        <ol className="flex flex-wrap items-center gap-2 text-[11px] uppercase tracking-[0.24em]" aria-label="Progress">
          {["Details", "Photos", "Valuation"].map((s, i) => (
            <li key={s} className="flex items-center gap-2">
              <span
                className={
                  step >= i + 1 ? "text-gold" : "text-white/35"
                }
                aria-current={step === i + 1 ? "step" : undefined}
              >
                <span className="mr-1.5">{step >= i + 1 ? <Check className="inline h-3.5 w-3.5" aria-hidden /> : `0${i + 1}`}</span>
                {s}
              </span>
              {i < 2 && <span className="h-px w-8 bg-white/15" aria-hidden />}
            </li>
          ))}
        </ol>
      </div>

      <AnimatePresence mode="wait">
        {step === 1 && (
          <motion.form
            key="details"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            className="glass p-8 md:p-10"
            onSubmit={(e) => {
              e.preventDefault();
              setStep(2);
            }}
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <Label htmlFor="ti-brand" className="mb-2 block">Brand</Label>
                <Select id="ti-brand" defaultValue="Porsche" required>
                  <option>Porsche</option><option>Ferrari</option><option>Lamborghini</option><option>McLaren</option>
                  <option>BMW</option><option>Mercedes-Benz</option><option>Land Rover</option><option>Other</option>
                </Select>
              </div>
              <div>
                <Label htmlFor="ti-model" className="mb-2 block">Model</Label>
                <Input id="ti-model" required placeholder="911 Turbo S" />
              </div>
              <div>
                <Label htmlFor="ti-year" className="mb-2 block">Year</Label>
                <Input id="ti-year" type="number" min={1980} max={2027} required placeholder="2023" />
              </div>
              <div>
                <Label htmlFor="ti-mileage" className="mb-2 block">Mileage</Label>
                <Input id="ti-mileage" type="number" min={0} required placeholder="24,000" />
              </div>
              <div>
                <Label htmlFor="ti-condition" className="mb-2 block">Condition</Label>
                <Select id="ti-condition" defaultValue="Excellent" required>
                  <option>Mint</option><option>Excellent</option><option>Very good</option><option>Good</option><option>Fair</option>
                </Select>
              </div>
              <div>
                <Label htmlFor="ti-service" className="mb-2 block">Service history</Label>
                <Select id="ti-service" defaultValue="Full" required>
                  <option>Full manufacturer history</option><option>Complete history</option><option>Partial history</option><option>None</option>
                </Select>
              </div>
              <div className="sm:col-span-2">
                <Label htmlFor="ti-notes" className="mb-2 block">Anything we should know? (optional)</Label>
                <Textarea id="ti-notes" placeholder="Paintwork, modifications, tyres, recent work…" />
              </div>
              <div className="sm:col-span-2">
                <Button type="submit" size="lg" className="w-full">
                  Continue to Photos
                </Button>
              </div>
            </div>
          </motion.form>
        )}

        {step === 2 && (
          <motion.div
            key="photos"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
          >
            <div className="glass p-8 md:p-10">
              <h3 className="flex items-center gap-3 font-heading text-xl font-semibold text-white">
                <ImagePlus className="h-5 w-5 text-gold" aria-hidden />
                Upload your vehicle
              </h3>
              <p className="mt-3 text-sm text-white/50">
                Four to eight photographs — front, rear, sides, interior and any imperfections. Clear, daylight images give the most accurate valuation.
              </p>

              <button
                onClick={() => fileRef.current?.click()}
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => {
                  e.preventDefault();
                  addFiles(e.dataTransfer.files);
                }}
                className="mt-8 flex w-full flex-col items-center justify-center gap-4 border-2 border-dashed border-white/15 px-6 py-16 text-white/45 transition-colors hover:border-gold hover:text-gold"
              >
                <Upload className="h-10 w-10" aria-hidden />
                <span className="text-sm">Drag & drop photographs here, or click to browse</span>
                <span className="text-[11px] uppercase tracking-[0.24em] text-white/30">JPG · PNG · HEIC — up to 8 images</span>
              </button>
              <input ref={fileRef} type="file" accept="image/*" multiple className="sr-only" onChange={(e) => addFiles(e.target.files)} aria-label="Upload vehicle photos" />

              {photos.length > 0 && (
                <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {photos.map((p, i) => (
                    <div key={i} className="group relative aspect-[4/3] overflow-hidden border border-white/10">
                      {/* eslint-disable-next-line @next/next/no-img-element -- blob: URLs from local upload, not optimizable */}
                      <img src={p.preview} alt={p.name} className="h-full w-full object-cover" />
                      <button
                        onClick={() => setPhotos((prev) => prev.filter((_, j) => j !== i))}
                        aria-label={`Remove ${p.name}`}
                        className="absolute right-2 top-2 flex h-7 w-7 items-center justify-center bg-carbon/70 text-white/70 hover:text-accent"
                      >
                        <X className="h-3.5 w-3.5" aria-hidden />
                      </button>
                    </div>
                  ))}
                </div>
              )}

              <div className="mt-8 flex flex-wrap gap-4">
                <Button variant="outline" onClick={() => setStep(1)}>
                  Back
                </Button>
                <Button size="lg" onClick={runEstimate} disabled={photos.length < 2} className="flex-1 sm:flex-none">
                  <Sparkles className="h-4 w-4" aria-hidden />
                  {photos.length < 2 ? "Add at least 2 photos" : "Get My Instant Valuation"}
                </Button>
              </div>
            </div>
          </motion.div>
        )}

        {step === 3 && (
          <motion.div
            key="estimate"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            className="glass relative overflow-hidden p-10 text-center md:p-16"
          >
            <div className="absolute -top-24 left-1/2 h-56 w-56 -translate-x-1/2 rounded-full bg-gold/10 blur-3xl" aria-hidden />
            {estimating ? (
              <div className="py-10">
                <motion.div
                  className="mx-auto h-16 w-16 animate-spin rounded-full border-2 border-gold/20 border-t-gold"
                  aria-label="Calculating valuation"
                />
                <p className="mt-8 font-display text-4xl uppercase text-white">Appraising your vehicle…</p>
                <p className="mt-3 text-sm text-white/45">Cross-referencing market data and condition factors</p>
              </div>
            ) : estimate ? (
              <div className="py-6">
                <Car className="mx-auto h-10 w-10 text-gold" aria-hidden />
                <p className="eyebrow mt-6">Your instant valuation</p>
                <p className="mt-3 font-display text-8xl text-gold-gradient md:text-9xl">
                  ${estimate.toLocaleString()}
                </p>
                <p className="mx-auto mt-5 max-w-md text-sm leading-relaxed text-white/55">
                  This estimate is valid for 14 days. Our appraisers will confirm the final figure at inspection — and it can be applied toward any vehicle in the atelier today.
                </p>
                <div className="mx-auto mt-9 flex max-w-md flex-col gap-3">
                  <Label htmlFor="ti-phone" className="text-left">Phone number for our appraisal team</Label>
                  <div className="flex gap-3">
                    <Input id="ti-phone" type="tel" placeholder="+1 (212) 555-0100" className="flex-1" />
                    <Button
                      onClick={() => {
                        setSubmitted(true);
                        setStep(4);
                      }}
                    >
                      Confirm
                    </Button>
                  </div>
                </div>
              </div>
            ) : null}
          </motion.div>
        )}

        {step === 4 && (
          <motion.div
            key="done"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass flex flex-col items-center gap-5 border border-gold/30 bg-gold/5 py-16 text-center"
          >
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-gold text-primary">
              <CalendarCheck className="h-7 w-7" aria-hidden />
            </span>
            <p className="font-display text-5xl uppercase text-white">Valuation secured</p>
            <p className="max-w-md text-sm leading-relaxed text-white/55">
              Thank you. An appraisal consultant will call you shortly to confirm your valuation of
              <strong className="text-gold"> ${estimate?.toLocaleString()}</strong> and book your inspection appointment.
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {submitted && step === 4 && (
        <div className="mt-10 glass p-8">
          <SectionHeading
            eyebrow="Next"
            title="Book Your Inspection"
            description="Pick a location and time — we prepare everything before you arrive."
          />
          <form className="mt-8 grid gap-5 sm:grid-cols-3" onSubmit={(e) => e.preventDefault()}>
            <div>
              <Label htmlFor="ti-loc" className="mb-2 block">Atelier</Label>
              <Select id="ti-loc" defaultValue={locations[0].id}>
                {locations.map((l) => (
                  <option key={l.id} value={l.id}>{l.name}</option>
                ))}
              </Select>
            </div>
            <div>
              <Label htmlFor="ti-date" className="mb-2 block">Preferred date</Label>
              <Input id="ti-date" type="date" />
            </div>
            <div>
              <Label htmlFor="ti-time" className="mb-2 block">Preferred time</Label>
              <Select id="ti-time" defaultValue="Morning">
                <option>Morning · 9–12</option>
                <option>Afternoon · 12–4</option>
                <option>Evening · 4–7</option>
              </Select>
            </div>
            <div className="sm:col-span-3">
              <Button type="submit" size="lg" className="w-full">
                Confirm Appointment
              </Button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}

export default function TradeInPage() {
  return (
    <>
      <PageHero
        eyebrow="Turn the page"
        title="Trade-In"
        description="Your current vehicle, valued honestly and applied instantly. An appraisal in minutes, not weeks."
        image="/images/vehicles/mercedes-amg-gt.jpg"
        crumb="Trade-In"
      />

      <section className="relative py-20">
        <div className="container-lux">
          <div className="grid items-start gap-12 lg:grid-cols-[1fr_1.5fr]">
            <div className="lg:sticky lg:top-28">
              <SectionHeading
                eyebrow="Fair, fast, transparent"
                title="Your Vehicle, Honestly Valued"
                description="Describe it, photograph it, and receive a market-verified valuation within minutes — not days."
              />
              <div className="mt-10 space-y-5">
                {[
                  { title: "Describe your vehicle", text: "Brand, model, year, mileage and condition in under two minutes." },
                  { title: "Upload photographs", text: "Clear daylight shots give our appraisers the detail they need." },
                  { title: "Receive your valuation", text: "An instant estimate, confirmed by a specialist at inspection." },
                  { title: "Apply it instantly", text: "Use the value against any vehicle in the atelier, or take it in cash." },
                ].map((s, i) => (
                  <Reveal key={s.title} delay={i * 0.08}>
                    <div className="flex gap-5">
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center border border-gold/40 bg-gold/5 font-display text-xl text-gold">
                        {i + 1}
                      </span>
                      <div>
                        <h3 className="font-heading font-semibold text-white">{s.title}</h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-white/50">{s.text}</p>
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>

            <Reveal delay={0.15}>
              <TradeInFlow />
            </Reveal>
          </div>
        </div>
      </section>

      <CTA />
    </>
  );
}
