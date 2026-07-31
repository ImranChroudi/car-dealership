import Link from "next/link";
import { ArrowRight, Compass, Eye, Gem } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/motion/reveal";
import { ParallaxImage } from "@/components/motion/parallax";
import { Counter } from "@/components/motion/counter";
import { Awards } from "@/components/sections/awards";
import { CTA } from "@/components/sections/cta";

const TIMELINE = [
  { year: "2005", title: "A showroom on Fifth Avenue", text: "AURUM opens with a single marque and a conviction: buying a great car should feel as exceptional as the car itself." },
  { year: "2010", title: "The certification standard", text: "We publish our 212-point inspection process — the first dealer to make verification fully transparent." },
  { year: "2014", title: "A second atelier in London", text: "Mayfair becomes home to our European flagship, uniting European collectors with our inventory." },
  { year: "2018", title: "The electric conversation", text: "AURUM launches its electric collection, becoming an early advocate for performance EVs without compromise." },
  { year: "2021", title: "Dubai and the global client", text: "Our DIFC showroom brings the atelier to the Middle East, serving a truly international clientele." },
  { year: "2024", title: "The AURUM Concierge", text: "We introduce our AI concierge — the first in luxury automotive retail — answering in English, French and Arabic, around the clock." },
  { year: "Today", title: "15,000 deliveries and counting", text: "15,000+ clients, 98% satisfaction, and one unchanged standard: drive excellence, own perfection." },
];

const TEAM = [
  { initials: "AC", name: "Adrian Cross", role: "Founder & Chairman" },
  { initials: "EV", name: "Elena Voss", role: "Chief Experience Officer" },
  { initials: "MH", name: "Marcus Hale", role: "Director, Collector Relations" },
  { initials: "JC", name: "Julian Cross", role: "Head of Curation" },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="Our story"
        title="The Atelier"
        description="For two decades, AURUM has defined what it means to buy — and own — an exceptional automobile."
        image="/images/showroom/showroom-night.jpg"
        crumb="About"
      />

      <section className="relative py-24">
        <div className="container-lux grid items-center gap-14 lg:grid-cols-2">
          <Reveal>
            <div className="relative overflow-hidden border border-white/10">
              <ParallaxImage src="/images/showroom/showroom-main.jpg" alt="Inside the AURUM Fifth Avenue showroom" className="aspect-[4/5]" speed={0.12} />
              <div className="absolute inset-0 bg-gradient-to-t from-carbon/70 to-transparent" />
              <p className="absolute bottom-6 left-6 text-[11px] uppercase tracking-[0.26em] text-white/80">
                The Fifth Avenue Atelier
              </p>
            </div>
          </Reveal>
          <div>
            <SectionHeading
              eyebrow="Est. 2005"
              title="Where Craft Meets Conviction"
            />
            <Reveal delay={0.15}>
              <div className="mt-8 space-y-5 text-base leading-relaxed text-white/60">
                <p>
                  AURUM began with a simple observation: the finest cars deserve a purchase
                  experience to match. Not a lot, not a showroom floor — an atelier, where
                  provenance is verified, condition is obsessively documented, and every
                  client is known by name.
                </p>
                <p>
                  Two decades later, that conviction has carried us from a single Fifth Avenue
                  showroom to ateliers in London and Dubai, and into the garages of more than
                  fifteen thousand owners across the world.
                </p>
                <p>
                  We remain a curator, not a supermarket. Every vehicle that carries the
                  AURUM name has earned it.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.25}>
              <div className="mt-10 grid grid-cols-2 gap-px overflow-hidden border border-white/10 bg-white/10 sm:grid-cols-4">
                {[
                  { v: 500, s: "+", l: "Vehicles" },
                  { v: 20, s: "", l: "Years" },
                  { v: 98, s: "%", l: "Satisfaction" },
                  { v: 15000, s: "+", l: "Deliveries" },
                ].map((s) => (
                  <div key={s.l} className="bg-carbon px-4 py-6 text-center">
                    <p className="font-display text-3xl text-gold">
                      <Counter to={s.v} suffix={s.s} />
                    </p>
                    <p className="mt-1 text-[9px] uppercase tracking-[0.24em] text-white/45">{s.l}</p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="relative py-24">
        <div className="container-lux">
          <SectionHeading
            eyebrow="Two decades"
            title="The Journey"
            align="center"
          />
          <div className="relative mt-16">
            <span className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-gradient-to-b from-gold/50 via-white/15 to-transparent md:block hidden" aria-hidden />
            <div className="space-y-12">
              {TIMELINE.map((t, i) => (
                <Reveal key={t.year} delay={0.05}>
                  <div className={`relative grid gap-4 md:grid-cols-2 ${i % 2 ? "md:[&>*:first-child]:order-2" : ""}`}>
                    <div className={i % 2 ? "md:pl-16 md:text-left" : "md:pr-16 md:text-right"}>
                      <p className="font-display text-5xl text-gold">{t.year}</p>
                      <h3 className="mt-2 font-heading text-lg font-semibold text-white">{t.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-white/50">{t.text}</p>
                    </div>
                    <span className="absolute left-1/2 top-2 hidden h-3 w-3 -translate-x-1/2 rotate-45 border border-gold bg-carbon md:block" aria-hidden />
                    <div />
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="relative py-24">
        <div className="container-lux">
          <div className="grid gap-px overflow-hidden border border-white/10 bg-white/10 md:grid-cols-2">
            <div className="bg-carbon p-10 md:p-14">
              <Compass className="h-8 w-8 text-gold" aria-hidden />
              <h3 className="mt-6 font-display text-4xl uppercase text-white">Our Mission</h3>
              <p className="mt-5 text-base leading-relaxed text-white/55">
                To make the ownership of exceptional automobiles as extraordinary as the
                automobiles themselves — through absolute transparency, obsessive curation
                and service without compromise.
              </p>
            </div>
            <div className="bg-carbon p-10 md:p-14">
              <Eye className="h-8 w-8 text-gold" aria-hidden />
              <h3 className="mt-6 font-display text-4xl uppercase text-white">Our Vision</h3>
              <p className="mt-5 text-base leading-relaxed text-white/55">
                A world where buying a great car is a ceremony of trust — where every
                collector, whatever the marque, knows exactly what they own, why it matters,
                and that it will be preserved for the next generation.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="relative py-24">
        <div className="container-lux">
          <SectionHeading
            eyebrow="The curators"
            title="The People Behind AURUM"
            description="A team of enthusiasts, engineers and custodians — obsessive about cars, and about the people who love them."
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {TEAM.map((m, i) => (
              <Reveal key={m.name} delay={i * 0.08}>
                <div className="group relative border border-white/10 bg-white/[0.02] p-8 text-center transition-colors hover:border-gold/40">
                  <span className="mx-auto flex h-24 w-24 items-center justify-center rounded-full border border-gold/40 bg-gold/5 font-heading text-2xl font-semibold text-gold transition-colors group-hover:bg-gold group-hover:text-primary">
                    {m.initials}
                  </span>
                  <h3 className="mt-6 font-heading text-lg font-semibold text-white">{m.name}</h3>
                  <p className="mt-1 text-[11px] uppercase tracking-[0.24em] text-gold">{m.role}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="relative pb-24">
        <div className="container-lux">
          <Reveal>
            <div className="flex flex-col items-center justify-between gap-6 border border-gold/30 bg-gold/[0.05] px-8 py-12 text-center md:flex-row md:text-left">
              <div className="flex items-center gap-5">
                <Gem className="h-9 w-9 shrink-0 text-gold" aria-hidden />
                <div>
                  <h3 className="font-heading text-xl font-semibold text-white">Experience the atelier yourself</h3>
                  <p className="mt-1 text-sm text-white/55">Private viewings available at any of our locations.</p>
                </div>
              </div>
              <Link
                href="/book-test-drive"
                className="group inline-flex h-12 shrink-0 items-center gap-2 bg-gold px-8 text-xs font-semibold uppercase tracking-[0.24em] text-primary transition-colors hover:bg-gold-light"
              >
                Book a Visit
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <Awards />
      <CTA />
    </>
  );
}
