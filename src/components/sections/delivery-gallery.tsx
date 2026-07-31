import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/motion/reveal";
import { ParallaxImage } from "@/components/motion/parallax";
import { Tilt } from "@/components/motion/tilt";

const GALLERY = [
  {
    src: "/images/showroom/showroom-main.jpg",
    alt: "AURUM Fifth Avenue showroom",
    label: "Fifth Avenue Atelier",
    span: "md:col-span-2 md:row-span-2",
  },
  {
    src: "/images/details/headlight-bmw.jpg",
    alt: "LED headlight detail",
    label: "Light, Precision, Craft",
  },
  {
    src: "/images/interiors/interior-leather.jpg",
    alt: "Hand-stitched leather interior",
    label: "Hand-Finished Leather",
  },
  {
    src: "/images/lifestyle/track-porsche.jpg",
    alt: "Porsche on circuit",
    label: "Performance Proven",
  },
  {
    src: "/images/interiors/interior-dashboard.jpg",
    alt: "Luxury dashboard",
    label: "A Cabin of Quiet",
  },
];

export function DeliveryGallery() {
  return (
    <section className="relative overflow-hidden py-24 md:py-32">
      <div className="container-lux relative">
        <SectionHeading
          eyebrow="Inside the Atelier"
          title="Where Machines Become Masterpieces"
          description="Step into our world — a showroom treated as a gallery, delivery treated as a ceremony, and every detail treated as a signature."
          align="center"
        />

        <div className="mt-16 grid grid-cols-1 gap-4 md:grid-cols-3">
          <Reveal className="md:col-span-2 md:row-span-2">
            <Tilt max={4} className="group relative h-full min-h-[380px] overflow-hidden">
              <ParallaxImage
                src="/images/showroom/showroom-main.jpg"
                alt="AURUM Fifth Avenue showroom"
                className="h-full min-h-[380px]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-carbon/90 via-carbon/20 to-transparent" />
              <span className="absolute left-6 top-6 border border-gold/40 bg-carbon/50 px-3 py-1.5 text-[10px] uppercase tracking-[0.28em] text-gold backdrop-blur-sm">
                The Atelier
              </span>
              <p className="absolute bottom-6 left-6 font-heading text-xl font-semibold text-white md:text-2xl">
                Fifth Avenue Showroom
              </p>
            </Tilt>
          </Reveal>

          {GALLERY.slice(1).map((g, i) => (
            <Reveal key={g.src} delay={0.1 + i * 0.08} className={i === 0 ? "md:col-span-1" : ""}>
              <Tilt max={5} className="group relative h-full min-h-[240px] overflow-hidden">
                <ParallaxImage src={g.src} alt={g.alt} className="h-full min-h-[240px]" speed={0.12} />
                <div className="absolute inset-0 bg-gradient-to-t from-carbon/85 via-transparent to-transparent opacity-80 transition-opacity group-hover:opacity-60" />
                <p className="absolute bottom-5 left-5 text-[11px] uppercase tracking-[0.24em] text-white/80">
                  {g.label}
                </p>
              </Tilt>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.2}>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-x-10 gap-y-4 text-[11px] uppercase tracking-[0.24em] text-white/45">
            <span>Enclosed delivery</span>
            <span className="h-1 w-1 rotate-45 bg-gold" aria-hidden />
            <span>Key ceremony</span>
            <span className="h-1 w-1 rotate-45 bg-gold" aria-hidden />
            <span>Detail & ceramic coating</span>
            <span className="h-1 w-1 rotate-45 bg-gold" aria-hidden />
            <span>Concierge aftercare</span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
