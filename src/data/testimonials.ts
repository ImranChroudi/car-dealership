export type Testimonial = {
  name: string;
  role: string;
  location: string;
  quote: string;
  vehicle: string;
  rating: number;
  initials: string;
  featured?: boolean;
};

export const testimonials: Testimonial[] = [
  {
    name: "Alexander Whitmore",
    role: "CEO, Whitmore Capital",
    location: "New York, NY",
    quote:
      "AURUM is not a dealership — it is an atelier. From the moment I stepped into the Fifth Avenue showroom, the experience was flawless. My 911 Turbo S arrived with a full tank, a handwritten note, and a handshake I will not forget.",
    vehicle: "Porsche 911 Turbo S",
    rating: 5,
    initials: "AW",
    featured: true,
  },
  {
    name: "Sofia Marchetti",
    role: "Creative Director",
    location: "Milan, IT",
    quote:
      "They found me a Rosso Corsa 488 GTB with 6,000 kilometres, full service history, and zero compromise. The financing was arranged in 48 hours. This is how buying a dream car should feel.",
    vehicle: "Ferrari 488 GTB",
    rating: 5,
    initials: "SM",
    featured: true,
  },
  {
    name: "James Okafor",
    role: "Founder, Nova Systems",
    location: "London, UK",
    quote:
      "I traded three cars through AURUM and every valuation was more generous than the market. Their concierge handled delivery across the Atlantic with white-glove precision. Extraordinary team.",
    vehicle: "McLaren 720S",
    rating: 5,
    initials: "JO",
  },
  {
    name: "Layla Haddad",
    role: "Architect",
    location: "Dubai, UAE",
    quote:
      "The AI concierge recommended the e-tron GT over the Model S — and it was absolutely right. Transparent pricing, a beautiful delivery experience, and aftercare that feels like a private club.",
    vehicle: "Audi e-tron GT",
    rating: 5,
    initials: "LH",
    featured: true,
  },
  {
    name: "Daniel Reyes",
    role: "Investment Director",
    location: "Miami, FL",
    quote:
      "Their team structured a financing package my bank could not match, with insurance and trade-in handled in one seamless process. I have bought four vehicles from AURUM. I will never go anywhere else.",
    vehicle: "Range Rover Autobiography",
    rating: 5,
    initials: "DR",
  },
  {
    name: "Charlotte Beaumont",
    role: "Hotelier",
    location: "Paris, FR",
    quote:
      "Discretion, taste and genuine expertise. The showroom feels like a gallery, and the consultants treat every question with patience and knowledge. A rare breed of luxury retail.",
    vehicle: "Mercedes-AMG GT",
    rating: 5,
    initials: "CB",
  },
  {
    name: "Marcus Feldmann",
    role: "Tech Entrepreneur",
    location: "Berlin, DE",
    quote:
      "Booked a test drive online at midnight — a 911 Carrera GTS was waiting for me that afternoon with a route pre-planned through the countryside. Perfection in every detail.",
    vehicle: "Porsche 911 Carrera GTS",
    rating: 5,
    initials: "MF",
  },
  {
    name: "Nadia Rahman",
    role: "Private Banker",
    location: "Geneva, CH",
    quote:
      "AURUM sourced a Heritage Edition Gallardo for my collection, verified by an independent inspector, and arranged secure storage. Their attention to the collector market is unmatched.",
    vehicle: "Lamborghini Gallardo",
    rating: 5,
    initials: "NR",
  },
];

export const googleReviews = {
  rating: 4.9,
  count: 1240,
  source: "Google Reviews",
};
