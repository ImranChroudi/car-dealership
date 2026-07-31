import Link from "next/link";
import { ArrowRight, Gem, Crown, ShieldCheck } from "lucide-react";
import { luxuryVehicles } from "@/data/vehicles";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { VehicleCard } from "@/components/vehicle-card";
import { Reveal } from "@/components/motion/reveal";
import { ParallaxImage } from "@/components/motion/parallax";
import { CTA } from "@/components/sections/cta";
import { CompareProvider } from "@/lib/compare";
import { CompareBar } from "@/components/compare-bar";

const STORIES = [
  {
    image: "/images/luxury/ferrari-red.jpg",
    alt: "Ferrari in Rosso Corsa",
    title: "The Prancing Horse",
    text: "Rosso Corsa and a twin-turbo V8. Our curated Ferrari collection spans modern icons and late-model classics — each verified, each preserved, each ready for its next chapter.",
    stat: "661 HP",
    statLabel: "Ferrari 488 GTB",
    reverse: false,
  },
  {
    image: "/images/luxury/lambo-orange.jpg",
    alt: "Lamborghini in Arancio",
    title: "Sculpted by Speed",
    text: "From the thunderous SVJ to the jewel-like Huracán, our Lamborghini collection is selected for character and provenance. A V12 is a closing chapter of engineering history — and an open door to investment.",
    stat: "759 HP",
    statLabel: "Aventador SVJ",
    reverse: true,
  },
  {
    image: "/images/luxury/rr-black.jpg",
    alt: "Range Rover Autobiography",
    title: "Commanding Serenity",
    text: "The flagship SUVs of the collection pair imposing presence with first-class interiors. Hand-finished leather, massaging seats and a twin-turbo V8 that shrugs off both highway and horizon.",
    stat: "523 HP",
    statLabel: "Range Rover Autobiography",
    reverse: false,
  },
];

export default function LuxuryCollectionPage() {
  return (
    <CompareProvider>
      <PageHero
        eyebrow="Beyond the ordinary"
        title="The Luxury Collection"
        description="A hand-selected assembly of the world's most desirable automobiles — supercars, grand tourers and flagships, each chosen for provenance, character and rarity."
        image="/images/luxury/mclaren-blue.jpg"
        crumb="Luxury Collection"
      />

      <section className="relative py-24">
        <div className="container-lux space-y-24">
          {STORIES.map((s) => (
            <div
              key={s.title}
              className="grid items-center gap-10 lg:grid-cols-2"
            >
              <Reveal className={s.reverse ? "lg:order-2" : ""}>
                <div className="group relative overflow-hidden border border-white/10">
                  <ParallaxImage src={s.image} alt={s.alt} className="aspect-[16/11]" speed={0.14} />
                  <div className="absolute inset-0 bg-gradient-to-t from-carbon/80 via-transparent to-transparent" />
                  <div className="absolute bottom-6 left-6">
                    <p className="font-display text-6xl text-gold">{s.stat}</p>
                    <p className="text-[11px] uppercase tracking-[0.26em] text-white/70">{s.statLabel}</p>
                  </div>
                </div>
              </Reveal>
              <Reveal delay={0.15} className={s.reverse ? "lg:order-1" : ""}>
                <div className="flex items-center gap-4">
                  <span className="h-px w-10 bg-gold/70" aria-hidden />
                  <span className="eyebrow">The Collection</span>
                </div>
                <h2 className="mt-5 font-display text-5xl uppercase leading-[0.95] text-white md:text-7xl">
                  {s.title}
                </h2>
                <p className="mt-6 max-w-lg text-base leading-relaxed text-white/55">
                  {s.text}
                </p>
                <Link
                  href="/inventory"
                  className="group mt-8 inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.26em] text-gold"
                >
                  Explore collection
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
                </Link>
              </Reveal>
            </div>
          ))}
        </div>
      </section>

      <section className="relative py-12">
        <div className="container-lux">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading
              eyebrow="Available now"
              title="Luxury Vehicles for Sale"
              description="Certified, inspected and ready for delivery. Every vehicle includes our signature warranty and white-glove handover."
            />
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {luxuryVehicles.map((v, i) => (
              <Reveal key={v.slug} delay={(i % 3) * 0.1}>
                <VehicleCard vehicle={v} index={i} compact />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="relative py-24">
        <div className="container-lux grid gap-px overflow-hidden border border-white/10 bg-white/10 md:grid-cols-3">
          {[
            { icon: Gem, title: "Curated Rarity", text: "Each vehicle is selected individually — never in bulk — and appraised against provenance and condition." },
            { icon: Crown, title: "White-Glove Handover", text: "Enclosed transport, full detail, key ceremony and a concierge that stays with you long after delivery." },
            { icon: ShieldCheck, title: "Bespoke Assurance", text: "Independent inspection, extended warranty and preferential service from the marque's own ateliers." },
          ].map((c) => (
            <div key={c.title} className="bg-carbon p-10">
              <c.icon className="h-8 w-8 text-gold" aria-hidden />
              <h3 className="mt-6 font-heading text-lg font-semibold text-white">{c.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-white/50">{c.text}</p>
            </div>
          ))}
        </div>
      </section>

      <CompareBar />
      <CTA />
    </CompareProvider>
  );
}
