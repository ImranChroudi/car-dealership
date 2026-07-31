import { ShieldCheck, BadgeCheck, Landmark, Crown, SearchCheck, Truck } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";

const REASONS = [
  {
    icon: BadgeCheck,
    title: "Certified Vehicles",
    text: "Every vehicle passes a 212-point certification covering provenance, paint, mechanicals and documentation.",
  },
  {
    icon: ShieldCheck,
    title: "Manufacturer Warranty",
    text: "Including certified pre-owned coverage and exclusive extended warranties across every marque we curate.",
  },
  {
    icon: Landmark,
    title: "Flexible Financing",
    text: "Private-bank lending, 36–84 month terms, and rates from 3.9% — structured by our in-house finance desk.",
  },
  {
    icon: Crown,
    title: "Luxury Customer Service",
    text: "A dedicated concierge for every client. Delivery, registration, insurance and aftercare handled entirely for you.",
  },
  {
    icon: SearchCheck,
    title: "Professional Inspection",
    text: "Independent, certified inspectors examine each vehicle before it joins the atelier. Trust is our standard.",
  },
  {
    icon: Truck,
    title: "Nationwide Delivery",
    text: "Enclosed, climate-controlled transport across the country, with white-glove handover and full documentation.",
  },
];

export function WhyChooseUs() {
  return (
    <section className="relative overflow-hidden py-24 md:py-32">
      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            "radial-gradient(circle at 15% 20%, rgba(212,175,55,0.08), transparent 40%)",
        }}
        aria-hidden
      />
      <div className="container-lux relative">
        <SectionHeading
          eyebrow="Why AURUM"
          title="Standard of the Extraordinary"
          description="Six commitments that define every interaction — from the first enquiry to years after delivery."
          align="center"
        />

        <div className="mt-16 grid gap-px overflow-hidden border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
          {REASONS.map((r, i) => (
            <div key={r.title} className="group relative bg-carbon p-8 transition-colors duration-500 hover:bg-secondary/60">
              <span className="absolute left-8 top-8 font-display text-4xl text-white/10 transition-colors group-hover:text-gold/25">
                0{i + 1}
              </span>
              <div className="mb-6 flex h-14 w-14 items-center justify-center border border-gold/40 bg-gold/5 text-gold transition-all duration-500 group-hover:bg-gold group-hover:text-primary">
                <r.icon className="h-6 w-6" aria-hidden />
              </div>
              <h3 className="font-heading text-lg font-semibold text-white">{r.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-white/50">{r.text}</p>
              <span className="absolute bottom-0 left-0 h-0.5 w-0 bg-gold transition-all duration-500 group-hover:w-full" aria-hidden />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
