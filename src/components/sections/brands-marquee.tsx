import { brands } from "@/data/vehicles";
import { Marquee } from "@/components/motion/marquee";

export function BrandsMarquee() {
  return (
    <section className="border-y border-white/10 bg-carbon py-10" aria-label="Premium brands we represent">
      <Marquee className="py-2">
        {brands.map((b) => (
          <div key={b} className="mx-10 flex items-center gap-10 whitespace-nowrap">
            <span className="font-display text-4xl uppercase tracking-[0.15em] text-white/25 transition-colors hover:text-gold/70 md:text-5xl">
              {b}
            </span>
            <span className="h-1.5 w-1.5 rotate-45 bg-gold/50" aria-hidden />
          </div>
        ))}
      </Marquee>
    </section>
  );
}
