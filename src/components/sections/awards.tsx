import { Trophy, Award, Star, Medal } from "lucide-react";
import { Marquee } from "@/components/motion/marquee";

const AWARDS = [
  { icon: Trophy, title: "Dealer of the Year", org: "International Luxury Auto Awards" },
  { icon: Award, title: "Best Showroom Experience", org: "Automotive Retail Excellence 2025" },
  { icon: Star, title: "Customer Experience Leader", org: "Luxury Brands Council" },
  { icon: Medal, title: "Top 1% Certified Dealers", org: "Global Automotive Index" },
];

export function Awards() {
  return (
    <section className="border-y border-white/10 bg-carbon py-14" aria-label="Awards and recognition">
      <div className="container-lux">
        <div className="flex items-center gap-4">
          <span className="h-px w-10 bg-gold/70" aria-hidden />
          <span className="eyebrow">Recognition</span>
        </div>
      </div>
      <Marquee className="mt-8" reverse>
        {AWARDS.map((a) => (
          <div key={a.title} className="mx-8 flex items-center gap-5">
            <a.icon className="h-8 w-8 text-gold" aria-hidden />
            <div className="whitespace-nowrap">
              <p className="font-heading text-sm font-semibold uppercase tracking-wider text-white">
                {a.title}
              </p>
              <p className="text-[11px] uppercase tracking-[0.2em] text-white/40">{a.org}</p>
            </div>
            <span className="mx-6 h-8 w-px bg-white/10" aria-hidden />
          </div>
        ))}
      </Marquee>
    </section>
  );
}
