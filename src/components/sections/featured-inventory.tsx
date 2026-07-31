import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { featuredVehicles } from "@/data/vehicles";
import { SectionHeading } from "@/components/section-heading";
import { VehicleCard } from "@/components/vehicle-card";
import { Reveal } from "@/components/motion/reveal";

export function FeaturedInventory() {
  return (
    <section className="relative py-24 md:py-32" id="featured">
      <div className="container-lux relative">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Featured Inventory"
            title="The Current Collection"
            description="Exceptional vehicles, verified provenance, available now. Every car in the atelier has earned its place."
          />
          <Reveal delay={0.2}>
            <Link
              href="/inventory"
              className="group inline-flex h-12 items-center gap-2 border border-white/20 px-7 text-[11px] uppercase tracking-[0.26em] text-white transition-all hover:border-gold hover:text-gold"
            >
              View All Vehicles
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
            </Link>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featuredVehicles.slice(0, 6).map((v, i) => (
            <Reveal key={v.slug} delay={(i % 3) * 0.1}>
              <VehicleCard vehicle={v} index={i} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
