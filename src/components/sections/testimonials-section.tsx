import { googleReviews } from "@/data/testimonials";
import { SectionHeading } from "@/components/section-heading";
import { TestimonialShowcase } from "@/components/sections/testimonials";
import { Reveal } from "@/components/motion/reveal";
import { Counter } from "@/components/motion/counter";

export function TestimonialsSection() {
  return (
    <section className="relative overflow-hidden py-24 md:py-32">
      <div className="absolute inset-0 bg-gradient-to-b from-carbon via-primary to-carbon" aria-hidden />
      <div className="container-lux relative grid items-center gap-14 lg:grid-cols-[1fr_1.3fr]">
        <div>
          <SectionHeading
            eyebrow="Client Voices"
            title="Trusted by Those Who Demand More"
            description="Thousands of deliveries, one standard — exceptional. Hear it in the words of our clients."
          />
          <Reveal delay={0.2}>
            <div className="mt-10 flex items-center gap-6 border border-white/10 bg-white/[0.03] p-6">
              <div>
                <p className="font-display text-6xl text-gold">
                  <Counter to={googleReviews.rating} duration={1.5} />
                </p>
                <div className="mt-1 flex gap-0.5 text-gold" aria-label="4.9 out of 5 stars">
                  {"★★★★★".split("").map((s, i) => (
                    <span key={i} className="text-sm" aria-hidden>
                      {s}
                    </span>
                  ))}
                </div>
              </div>
              <div className="text-sm leading-relaxed text-white/50">
                based on <strong className="text-white">{googleReviews.count}</strong> verified
                {googleReviews.source}
                <br />
                average across our ateliers
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.15}>
          <TestimonialShowcase limit={3} />
        </Reveal>
      </div>
    </section>
  );
}
