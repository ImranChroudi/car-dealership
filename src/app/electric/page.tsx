import { Zap, Battery, PlugZap } from "lucide-react";
import { electricVehicles } from "@/data/vehicles";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { VehicleCard } from "@/components/vehicle-card";
import { Reveal } from "@/components/motion/reveal";
import { Counter } from "@/components/motion/counter";
import { ParallaxImage } from "@/components/motion/parallax";
import { CTA } from "@/components/sections/cta";
import { CompareProvider } from "@/lib/compare";
import { CompareBar } from "@/components/compare-bar";

const STATS = [
  { value: 1020, suffix: " HP", label: "Peak output, tri-motor" },
  { value: 2.1, suffix: "s", label: "Fastest 0–100 km/h", decimals: 1 },
  { value: 637, suffix: " km", label: "Longest range on offer" },
  { value: 800, suffix: "V", label: "Ultra-fast charging" },
];

const CHARGING = [
  { title: "Home charging, arranged", text: "Our partners install a high-capacity charger before delivery — so your car arrives fully charged and ready." },
  { title: "Network access included", text: "Every electric vehicle ships with access to the premium fast-charging network across the continent." },
  { title: "Range, realistically", text: "We publish WLTP figures and real-world estimates — because range matters more than marketing." },
];

export default function ElectricPage() {
  return (
    <CompareProvider>
      <PageHero
        eyebrow="The silent future"
        title="Electric Vehicles"
        description="Instant torque. Zero emissions. No compromise. Our electric collection pairs hypercar acceleration with daily serenity — charged, certified and ready."
        image="/images/electric/tesla-model3.jpg"
        crumb="Electric Vehicles"
      />

      <section className="relative py-16">
        <div className="container-lux">
          <div className="grid gap-px overflow-hidden border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
            {STATS.map((s) => (
              <div key={s.label} className="bg-carbon px-8 py-9">
                <Zap className="mb-5 h-6 w-6 text-gold" aria-hidden />
                <p className="font-display text-6xl text-gold">
                  <Counter to={s.value} suffix={s.suffix} decimals={s.decimals ?? 0} />
                </p>
                <p className="mt-2 text-[11px] uppercase tracking-[0.24em] text-white/45">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative py-16">
        <div className="container-lux">
          <SectionHeading
            eyebrow="Available now"
            title="Electric Collection"
            description="Every electric vehicle in the atelier is certified, with battery health verified and charging history documented."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {electricVehicles.map((v, i) => (
              <Reveal key={v.slug} delay={(i % 3) * 0.1}>
                <VehicleCard vehicle={v} index={i} compact />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden py-24">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <div className="relative overflow-hidden border border-white/10">
              <ParallaxImage src="/images/electric/tesla-front.jpg" alt="Electric vehicle front lighting" className="aspect-[16/11]" speed={0.14} />
              <div className="absolute inset-0 bg-gradient-to-t from-carbon/80 to-transparent" />
              <div className="absolute bottom-6 left-6 flex items-center gap-3">
                <Battery className="h-6 w-6 text-gold" aria-hidden />
                <p className="text-[11px] uppercase tracking-[0.26em] text-white/80">Battery health certified</p>
              </div>
            </div>
          </Reveal>
          <div>
            <SectionHeading
              eyebrow="Ownership, electrified"
              title="Charging Made Effortless"
              description="The transition to electric is not about sacrifice — it is about simplicity. We handle every part of the equation."
            />
            <div className="mt-10 space-y-4">
              {CHARGING.map((c, i) => (
                <Reveal key={c.title} delay={0.1 + i * 0.1}>
                  <div className="flex gap-5 border border-white/10 bg-white/[0.03] p-6">
                    <span className="font-display text-4xl text-white/15">{`0${i + 1}`}</span>
                    <div>
                      <h3 className="font-heading text-lg font-semibold text-white">{c.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-white/50">{c.text}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="relative py-16">
        <div className="container-lux flex flex-col items-center gap-6 border border-gold/25 bg-gold/[0.04] px-8 py-12 text-center md:flex-row md:text-left">
          <PlugZap className="h-10 w-10 shrink-0 text-gold" aria-hidden />
          <div className="flex-1">
            <h3 className="font-heading text-xl font-semibold text-white">Test drive electric, today</h3>
            <p className="mt-2 text-sm text-white/55">
              Experience silence at speed. Book a private electric test drive at any of our ateliers.
            </p>
          </div>
          <a
            href="/book-test-drive?type=electric"
            className="inline-flex h-12 items-center gap-2 bg-gold px-8 text-xs font-semibold uppercase tracking-[0.24em] text-primary transition-colors hover:bg-gold-light"
          >
            Book Electric Test Drive
          </a>
        </div>
      </section>

      <CompareBar />
      <CTA />
    </CompareProvider>
  );
}
