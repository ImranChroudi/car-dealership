import { Hero } from "@/components/sections/hero";
import { BrandsMarquee } from "@/components/sections/brands-marquee";
import { FeaturedInventory } from "@/components/sections/featured-inventory";
import { HorizontalShowcase } from "@/components/sections/horizontal-showcase";
import { WhyChooseUs } from "@/components/sections/why-choose-us";
import { DeliveryGallery } from "@/components/sections/delivery-gallery";
import { AIConcierge } from "@/components/sections/ai-concierge";
import { TestimonialsSection } from "@/components/sections/testimonials-section";
import { BlogPreview } from "@/components/sections/blog-preview";
import { CTA } from "@/components/sections/cta";
import { Awards } from "@/components/sections/awards";

export default function HomePage() {
  return (
    <>
      <Hero />
      <BrandsMarquee />
      <FeaturedInventory />
      <HorizontalShowcase />
      <WhyChooseUs />
      <DeliveryGallery />
      <AIConcierge />
      <TestimonialsSection />
      <BlogPreview />
      <Awards />
      <CTA />
    </>
  );
}
