"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { MapPin, Phone, Mail, Clock, Plus, Check } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/motion/reveal";
import { Input, Label, Textarea } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/site";
import { faqs, locations } from "@/data/content";
import { CTA } from "@/components/sections/cta";

function FaqItem({ question, answer }: { question: string; answer: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border border-white/10 bg-white/[0.02] transition-colors hover:border-gold/30">
      <button
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="flex w-full items-center justify-between gap-6 px-6 py-5 text-left"
      >
        <span className="font-heading text-base font-semibold text-white">{question}</span>
        <span
          className={`flex h-9 w-9 shrink-0 items-center justify-center border border-white/15 text-gold transition-transform duration-300 ${open ? "rotate-45" : ""}`}
        >
          <Plus className="h-4 w-4" aria-hidden />
        </span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="px-6 pb-6 text-sm leading-relaxed text-white/55">{answer}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function ContactForm() {
  const [sent, setSent] = useState(false);
  return (
    <div className="glass p-8 md:p-10">
      <h2 className="font-heading text-xl font-semibold text-white">Send us a message</h2>
      {sent ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          className="mt-8 flex flex-col items-center gap-4 border border-gold/30 bg-gold/5 py-14 text-center"
        >
          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-gold text-primary">
            <Check className="h-6 w-6" aria-hidden />
          </span>
          <p className="font-display text-4xl uppercase text-white">Message received</p>
          <p className="max-w-sm text-sm text-white/55">
            Our concierge will reply within the hour during atelier opening hours.
          </p>
        </motion.div>
      ) : (
        <form
          className="mt-8 grid gap-5 sm:grid-cols-2"
          onSubmit={(e) => {
            e.preventDefault();
            setSent(true);
          }}
        >
          <div>
            <Label htmlFor="c-name" className="mb-2 block">Name</Label>
            <Input id="c-name" required autoComplete="name" placeholder="Your name" />
          </div>
          <div>
            <Label htmlFor="c-email" className="mb-2 block">Email</Label>
            <Input id="c-email" type="email" required autoComplete="email" placeholder="you@example.com" />
          </div>
          <div className="sm:col-span-2">
            <Label htmlFor="c-subject" className="mb-2 block">Subject</Label>
            <Select id="c-subject" defaultValue="General enquiry">
              <option>General enquiry</option>
              <option>Vehicle sourcing</option>
              <option>Financing</option>
              <option>Trade-in valuation</option>
              <option>Delivery & aftercare</option>
            </Select>
          </div>
          <div className="sm:col-span-2">
            <Label htmlFor="c-message" className="mb-2 block">Message</Label>
            <Textarea id="c-message" required placeholder="Tell us about the vehicle you have in mind…" />
          </div>
          <div className="sm:col-span-2">
            <Button type="submit" size="lg" className="w-full">
              Send Message
            </Button>
          </div>
        </form>
      )}
    </div>
  );
}

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="We are listening"
        title="Contact"
        description="A conversation with AURUM begins like any great relationship — with a question. Ask us anything."
        image="/images/interiors/interior-cabin.jpg"
        crumb="Contact"
      />

      <section className="relative py-20">
        <div className="container-lux">
          <div className="grid gap-px overflow-hidden border border-white/10 bg-white/10 md:grid-cols-4">
            {[
              { icon: MapPin, title: "Visit", text: `${siteConfig.address.street}, ${siteConfig.address.city}` },
              { icon: Phone, title: "Call", text: siteConfig.phone },
              { icon: Mail, title: "Email", text: siteConfig.email },
              { icon: Clock, title: "Hours", text: siteConfig.hours.mondayFriday },
            ].map((c) => (
              <div key={c.title} className="bg-carbon p-8">
                <c.icon className="h-6 w-6 text-gold" aria-hidden />
                <h3 className="mt-5 font-heading text-sm font-semibold uppercase tracking-wider text-white">{c.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/55">{c.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative py-20">
        <div className="container-lux grid gap-12 lg:grid-cols-[1.2fr_1fr]">
          <Reveal>
            <ContactForm />
          </Reveal>
          <div className="space-y-6">
            <SectionHeading
              eyebrow="Our ateliers"
              title="Find Us"
            />
            <div className="space-y-4">
              {locations.map((l) => (
                <div key={l.id} className="group flex items-start gap-4 border border-white/10 bg-white/[0.02] p-5 transition-colors hover:border-gold/40">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-gold" aria-hidden />
                  <div>
                    <p className="font-heading font-semibold text-white">{l.name}</p>
                    <p className="mt-1 text-sm text-white/50">{l.address}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="relative aspect-[16/9] overflow-hidden border border-white/10" aria-hidden>
              <Image src="/images/showroom/showroom-night.jpg" alt="" fill sizes="(max-width: 1024px) 100vw, 50vw" loading="lazy" className="object-cover opacity-80" />
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-gold/90 text-primary">
                  <MapPin className="h-6 w-6" aria-hidden />
                </span>
              </div>
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-carbon to-transparent p-5">
                <p className="text-sm font-heading text-white">Fifth Avenue Atelier — Flagship</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="relative py-20">
        <div className="container-lux">
          <SectionHeading
            eyebrow="Before you ask"
            title="Frequently Asked"
            align="center"
          />
          <div className="mx-auto mt-12 max-w-3xl space-y-3">
            {faqs.map((f, i) => (
              <Reveal key={f.question} delay={i * 0.05}>
                <FaqItem question={f.question} answer={f.answer} />
              </Reveal>
            ))}
          </div>
          <p className="mt-8 text-center text-sm text-white/45">
            Still curious? <a href={`tel:${siteConfig.phone.replace(/[^+\d]/g, "")}`} className="text-gold hover:underline">Call the concierge</a>.
          </p>
        </div>
      </section>

      <CTA />
    </>
  );
}
