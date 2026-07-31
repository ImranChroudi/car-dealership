import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  CalendarCheck,
  Check,
  Gauge,
  ShieldCheck,
  Zap,
  Fuel,
  Cog,
  Timer,
  GaugeCircle,
  Milestone,
} from "lucide-react";
import { getVehicle, vehicles } from "@/data/vehicles";
import { siteConfig } from "@/lib/site";
import { formatPrice, formatNumber } from "@/lib/utils";
import { VehicleGallery } from "@/components/vehicle-gallery";
import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/motion/reveal";
import { CTA } from "@/components/sections/cta";
import { VehicleCard } from "@/components/vehicle-card";

export function generateStaticParams() {
  return vehicles.map((v) => ({ slug: v.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const vehicle = getVehicle(slug);
  if (!vehicle) return { title: "Vehicle Not Found" };
  return {
    title: `${vehicle.brand} ${vehicle.name} — ${formatPrice(vehicle.price)}`,
    description: vehicle.description,
    openGraph: {
      title: `${vehicle.brand} ${vehicle.name}`,
      description: vehicle.description,
      images: [`${siteConfig.url}${vehicle.image}`],
    },
    alternates: { canonical: `${siteConfig.url}/inventory/${vehicle.slug}` },
  };
}

export default async function VehiclePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const vehicle = getVehicle(slug);
  if (!vehicle) notFound();

  const similar = vehicles.filter((v) => v.slug !== slug).slice(0, 3);

  const specs = [
    { icon: Gauge, label: "Horsepower", value: `${vehicle.horsepower} HP` },
    { icon: Zap, label: "0–100 km/h", value: `${vehicle.acceleration}s` },
    { icon: Fuel, label: "Fuel", value: vehicle.fuel },
    { icon: Cog, label: "Transmission", value: vehicle.transmission },
    { icon: Milestone, label: "Top Speed", value: `${vehicle.topSpeed} km/h` },
    { icon: GaugeCircle, label: "Torque", value: `${formatNumber(vehicle.torque)} Nm` },
    { icon: Timer, label: "Mileage", value: `${formatNumber(vehicle.mileage)} mi` },
    { icon: ShieldCheck, label: "Drivetrain", value: vehicle.drivetrain },
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Vehicle",
    name: `${vehicle.brand} ${vehicle.name}`,
    brand: { "@type": "Brand", name: vehicle.brand },
    model: vehicle.name,
    vehicleModelDate: vehicle.year,
    description: vehicle.description,
    image: `${siteConfig.url}${vehicle.image}`,
    vehicleIdentificationNumber: `AURUM-${vehicle.slug.toUpperCase()}`,
    color: vehicle.color,
    vehicleConfiguration: vehicle.engine,
    fuelType: vehicle.fuel,
    vehicleTransmission: vehicle.transmission,
    bodyType: vehicle.category,
    mileageFromOdometer: {
      "@type": "QuantitativeValue",
      value: vehicle.mileage,
      unitCode: "SMI",
    },
    offers: {
      "@type": "Offer",
      price: vehicle.price,
      priceCurrency: "USD",
      availability: "https://schema.org/InStock",
      url: `${siteConfig.url}/inventory/${vehicle.slug}`,
      seller: { "@type": "AutoDealer", name: `${siteConfig.name} Motors` },
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "5",
      reviewCount: "47",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <section className="relative pt-28">
        <div className="container-lux">
          <nav aria-label="Breadcrumb" className="mb-8 flex flex-wrap items-center gap-2 text-[11px] uppercase tracking-[0.24em] text-white/50">
            <Link href="/" className="transition-colors hover:text-gold">Home</Link>
            <span aria-hidden>·</span>
            <Link href="/inventory" className="transition-colors hover:text-gold">Inventory</Link>
            <span aria-hidden>·</span>
            <span className="text-white/80">{vehicle.brand} {vehicle.name}</span>
          </nav>

          <div className="flex flex-wrap items-end justify-between gap-6">
            <Reveal>
              <p className="eyebrow mb-3">
                {vehicle.brand} · {vehicle.year} · {vehicle.category}
              </p>
              <h1 className="font-display text-6xl uppercase leading-[0.9] text-white md:text-8xl">
                {vehicle.name}
              </h1>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="flex items-center gap-4">
                <p className="font-display text-4xl text-gold md:text-5xl">
                  {formatPrice(vehicle.price)}
                </p>
                <Link
                  href={`/book-test-drive?vehicle=${vehicle.slug}`}
                  className="flex h-13 items-center gap-2 bg-gold px-8 text-xs font-semibold uppercase tracking-[0.24em] text-primary transition-colors hover:bg-gold-light"
                >
                  <CalendarCheck className="h-4 w-4" aria-hidden />
                  Book Test Drive
                </Link>
              </div>
            </Reveal>
          </div>

          <div className="mt-10">
            <VehicleGallery images={vehicle.gallery} title={`${vehicle.brand} ${vehicle.name}`} />
          </div>

          <div className="mt-16 grid gap-16 lg:grid-cols-[1.5fr_1fr]">
            <div>
              <SectionHeading
                eyebrow="The Machine"
                title="Designed to Be Driven"
                description={vehicle.description}
              />

              <div className="mt-12 grid gap-px overflow-hidden border border-white/10 bg-white/10 sm:grid-cols-2">
                {specs.map(({ icon: Icon, label, value }) => (
                  <div key={label} className="flex items-center gap-4 bg-carbon p-6 transition-colors hover:bg-secondary/50">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center border border-gold/40 bg-gold/5 text-gold">
                      <Icon className="h-5 w-5" aria-hidden />
                    </span>
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.26em] text-white/40">{label}</p>
                      <p className="font-heading text-lg font-semibold text-white">{value}</p>
                    </div>
                  </div>
                ))}
              </div>

              {vehicle.range && (
                <div className="mt-10 flex items-center gap-4 border border-gold/30 bg-gold/5 p-6">
                  <Zap className="h-6 w-6 text-gold" aria-hidden />
                  <p className="text-sm text-white/75">
                    <strong className="font-heading text-xl text-gold">{vehicle.range} km</strong>{" "}
                    estimated WLTP range on a full charge.
                  </p>
                </div>
              )}
            </div>

            <div className="space-y-10">
              <div>
                <h2 className="font-heading text-xl font-semibold text-white">
                  <span className="eyebrow mb-2 block">Appointments</span>
                  Features
                </h2>
                <ul className="mt-5 grid gap-3">
                  {vehicle.features.map((f) => (
                    <li key={f} className="flex items-center gap-3 border-b border-white/5 pb-3 text-sm text-white/70">
                      <Check className="h-4 w-4 shrink-0 text-gold" aria-hidden />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h2 className="font-heading text-xl font-semibold text-white">
                  <span className="eyebrow mb-2 block">Protection</span>
                  Safety Technologies
                </h2>
                <ul className="mt-5 grid gap-3">
                  {vehicle.safety.map((s) => (
                    <li key={s} className="flex items-center gap-3 border-b border-white/5 pb-3 text-sm text-white/70">
                      <ShieldCheck className="h-4 w-4 shrink-0 text-gold" aria-hidden />
                      {s}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h2 className="font-heading text-xl font-semibold text-white">
                  <span className="eyebrow mb-2 block">Numbers</span>
                  Performance
                </h2>
                <ul className="mt-5 grid gap-3">
                  {vehicle.performance.map((p) => (
                    <li key={p} className="flex items-center gap-3 border-b border-white/5 pb-3 text-sm text-white/70">
                      <Zap className="h-4 w-4 shrink-0 text-gold" aria-hidden />
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="relative py-24">
        <div className="container-lux">
          <div className="flex flex-wrap items-center justify-between gap-6">
            <SectionHeading eyebrow="Continue Browsing" title="More from the Atelier" />
            <Link
              href="/inventory"
              className="group inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.26em] text-white/60 transition-colors hover:text-gold"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden />
              Back to inventory
            </Link>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {similar.map((v, i) => (
              <VehicleCard key={v.slug} vehicle={v} index={i} compact />
            ))}
          </div>
        </div>
      </section>

      <CTA />
    </>
  );
}
