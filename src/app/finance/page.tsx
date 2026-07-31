"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Calculator, Check, Landmark, Shield, BadgeDollarSign, PiggyBank } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/motion/reveal";
import { Input, Label } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { CTA } from "@/components/sections/cta";

function FinanceCalculator() {
  const [price, setPrice] = useState(150000);
  const [down, setDown] = useState(30000);
  const [term, setTerm] = useState(60);
  const [rate, setRate] = useState(4.9);

  const principal = Math.max(price - down, 0);
  const monthlyRate = rate / 100 / 12;
  const monthly =
    monthlyRate === 0
      ? principal / term
      : (principal * monthlyRate * Math.pow(1 + monthlyRate, term)) /
        (Math.pow(1 + monthlyRate, term) - 1);
  const totalInterest = monthly * term - principal;

  const fmt = (n: number) =>
    new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 0,
    }).format(n);

  return (
    <div className="grid gap-10 lg:grid-cols-2">
      <div className="glass p-8 md:p-10">
        <div className="flex items-center gap-3">
          <Calculator className="h-5 w-5 text-gold" aria-hidden />
          <h2 className="font-heading text-xl font-semibold text-white">Monthly Payment Calculator</h2>
        </div>

        <div className="mt-8 space-y-8">
          <div>
            <div className="mb-3 flex items-center justify-between">
              <Label htmlFor="price">Vehicle price</Label>
              <span className="font-heading text-lg text-gold">{fmt(price)}</span>
            </div>
            <input
              id="price"
              type="range"
              min={50000}
              max={650000}
              step={5000}
              value={price}
              onChange={(e) => setPrice(Number(e.target.value))}
              className="w-full"
            />
          </div>

          <div>
            <div className="mb-3 flex items-center justify-between">
              <Label htmlFor="down">Down payment</Label>
              <span className="font-heading text-lg text-gold">{fmt(down)}</span>
            </div>
            <input
              id="down"
              type="range"
              min={0}
              max={Math.round(price * 0.8)}
              step={5000}
              value={down}
              onChange={(e) => setDown(Number(e.target.value))}
              className="w-full"
            />
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <Label htmlFor="term" className="mb-3 block">Term</Label>
              <Select id="term" value={term} onChange={(e) => setTerm(Number(e.target.value))}>
                <option value={36}>36 months</option>
                <option value={48}>48 months</option>
                <option value={60}>60 months</option>
                <option value={72}>72 months</option>
                <option value={84}>84 months</option>
              </Select>
            </div>
            <div>
              <Label htmlFor="rate" className="mb-3 block">Est. APR</Label>
              <Select id="rate" value={rate} onChange={(e) => setRate(Number(e.target.value))}>
                <option value={3.9}>3.9%</option>
                <option value={4.9}>4.9%</option>
                <option value={5.9}>5.9%</option>
                <option value={6.9}>6.9%</option>
              </Select>
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-6">
        <motion.div
          layout
          className="relative overflow-hidden border border-gold/30 bg-gradient-to-br from-secondary to-carbon p-10"
        >
          <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-gold/10 blur-3xl" aria-hidden />
          <p className="eyebrow">Estimated monthly payment</p>
          <motion.p
            key={monthly}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-4 font-display text-7xl text-gold"
          >
            {fmt(monthly)}
          </motion.p>
          <div className="mt-6 grid grid-cols-2 gap-6 border-t border-white/10 pt-6 text-sm">
            <div>
              <p className="text-[10px] uppercase tracking-[0.24em] text-white/40">Principal</p>
              <p className="mt-1 font-heading text-lg text-white">{fmt(principal)}</p>
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-[0.24em] text-white/40">Total interest</p>
              <p className="mt-1 font-heading text-lg text-white">{fmt(Math.max(totalInterest, 0))}</p>
            </div>
          </div>
        </motion.div>

        <div className="glass p-8">
          <h3 className="font-heading text-lg font-semibold text-white">Why finance with AURUM?</h3>
          <ul className="mt-5 space-y-3">
            {[
              "Rates from 3.9% APR for qualified buyers",
              "Decisions within 48 hours, no hidden fees",
              "Trade-in value applied instantly",
              "Balloon and seasonal-payment structures available",
            ].map((f) => (
              <li key={f} className="flex items-start gap-3 text-sm text-white/70">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden />
                {f}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

const INSURANCE = [
  {
    icon: Shield,
    title: "Comprehensive",
    text: "Full coverage including collision, theft, fire and natural perils, with agreed-value protection for collectible vehicles.",
    price: "From $142/mo",
    featured: true,
  },
  {
    icon: Landmark,
    title: "Agreed Value",
    text: "Protects collector and limited-edition models at their insured valuation — never book value.",
    price: "From $189/mo",
  },
  {
    icon: PiggyBank,
    title: "Liability Plus",
    text: "Essential third-party protection with optional extras, tailored to daily drivers.",
    price: "From $61/mo",
  },
];

function FinanceApplication() {
  const [submitted, setSubmitted] = useState(false);
  return (
    <div className="glass p-8 md:p-10">
      <div className="flex items-center gap-3">
        <BadgeDollarSign className="h-5 w-5 text-gold" aria-hidden />
        <h2 className="font-heading text-xl font-semibold text-white">Finance Application</h2>
      </div>
      {submitted ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          className="mt-8 flex flex-col items-center gap-4 border border-gold/30 bg-gold/5 py-14 text-center"
        >
          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-gold text-primary">
            <Check className="h-6 w-6" aria-hidden />
          </span>
          <p className="font-display text-4xl uppercase text-white">Application received</p>
          <p className="max-w-sm text-sm text-white/55">
            Our finance desk will contact you within one business hour with a pre-qualification and next steps.
          </p>
        </motion.div>
      ) : (
        <form
          className="mt-8 grid gap-5 sm:grid-cols-2"
          onSubmit={(e) => {
            e.preventDefault();
            setSubmitted(true);
          }}
        >
          <div>
            <Label htmlFor="fin-first" className="mb-2 block">First name</Label>
            <Input id="fin-first" required autoComplete="given-name" placeholder="Alexander" />
          </div>
          <div>
            <Label htmlFor="fin-last" className="mb-2 block">Last name</Label>
            <Input id="fin-last" required autoComplete="family-name" placeholder="Whitmore" />
          </div>
          <div>
            <Label htmlFor="fin-email" className="mb-2 block">Email</Label>
            <Input id="fin-email" type="email" required autoComplete="email" placeholder="you@example.com" />
          </div>
          <div>
            <Label htmlFor="fin-phone" className="mb-2 block">Phone</Label>
            <Input id="fin-phone" type="tel" required autoComplete="tel" placeholder="+1 (212) 555-0100" />
          </div>
          <div className="sm:col-span-2">
            <Label htmlFor="fin-amount" className="mb-2 block">Requested amount</Label>
            <Input id="fin-amount" type="number" min={25000} placeholder="150000" />
          </div>
          <div className="sm:col-span-2">
            <Label htmlFor="fin-vehicle" className="mb-2 block">Vehicle of interest (optional)</Label>
            <Input id="fin-vehicle" placeholder="e.g. Porsche 911 Turbo S" />
          </div>
          <div className="sm:col-span-2">
            <Button type="submit" className="w-full">
              Submit Application
            </Button>
            <p className="mt-3 text-center text-[11px] text-white/35">
              A credit check is not required for a pre-qualification estimate.
            </p>
          </div>
        </form>
      )}
    </div>
  );
}

export default function FinancePage() {
  return (
    <>
      <PageHero
        eyebrow="Own the extraordinary"
        title="Luxury Financing"
        description="Flexible, transparent finance structured by our in-house desk — so the car you deserve is the car you drive."
        image="/images/lifestyle/drive-blue.jpg"
        crumb="Finance"
      />

      <section className="relative py-20">
        <div className="container-lux">
          <SectionHeading
            eyebrow="Build your plan"
            title="Calculate Your Monthly Drive"
            description="Adjust price, down payment and term to shape a plan that fits. These figures are estimates — final terms are confirmed by our finance desk."
          />
          <div className="mt-12">
            <FinanceCalculator />
          </div>
        </div>
      </section>

      <section className="relative py-20">
        <div className="container-lux">
          <SectionHeading
            eyebrow="Protect the machine"
            title="Insurance, Arranged for You"
            description="Specialist automotive insurers who understand that a car like this is an asset, not an appliance."
          />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {INSURANCE.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.1}>
                <div className={`relative h-full p-8 ${p.featured ? "border border-gold/40 bg-gold/[0.06]" : "border border-white/10 bg-white/[0.03]"}`}>
                  {p.featured && (
                    <span className="absolute right-6 top-6 border border-gold/40 px-3 py-1 text-[9px] uppercase tracking-[0.26em] text-gold">
                      Most chosen
                    </span>
                  )}
                  <p.icon className="h-8 w-8 text-gold" aria-hidden />
                  <h3 className="mt-6 font-heading text-lg font-semibold text-white">{p.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-white/50">{p.text}</p>
                  <p className="mt-6 font-display text-3xl text-gold">{p.price}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="relative py-20">
        <div className="container-lux grid gap-12 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <SectionHeading
              eyebrow="Take the next step"
              title="Apply in Minutes"
              description="Tell us what you have in mind. Our finance desk structures the numbers while you imagine the drive home."
            />
          </div>
          <Reveal delay={0.1}>
            <FinanceApplication />
          </Reveal>
        </div>
      </section>

      <CTA />
    </>
  );
}
