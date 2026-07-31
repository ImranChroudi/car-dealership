export type Faq = { question: string; answer: string };

export const faqs: Faq[] = [
  {
    question: "Do you offer financing on all vehicles?",
    answer:
      "Yes. Our in-house finance desk partners with leading private banks and specialty lenders to arrange flexible financing on every vehicle — from 36 to 84 months, with competitive rates for qualified buyers.",
  },
  {
    question: "Are your vehicles certified and inspected?",
    answer:
      "Every vehicle passes our 212-point inspection covering paint depth, chassis geometry, mechanical systems and full provenance verification. Certified vehicles also receive an extended warranty.",
  },
  {
    question: "Can I trade in my current vehicle?",
    answer:
      "Absolutely. Submit your vehicle details and photographs through our Trade-In page, and receive a market-verified valuation within 24 hours. The value can be applied directly toward your purchase.",
  },
  {
    question: "Do you provide nationwide delivery?",
    answer:
      "Yes — enclosed, climate-controlled transport is available throughout North America, the Middle East and Europe. Delivery includes white-glove inspection and full documentation.",
  },
  {
    question: "How does the test drive booking work?",
    answer:
      "Choose your vehicle, preferred showroom, date and time. Our concierge confirms instantly, prepares the vehicle, and a consultant designs a route that lets the car perform. Extended and multi-vehicle test drives are available by arrangement.",
  },
  {
    question: "Is the AI concierge available 24/7?",
    answer:
      "Yes. The AURUM concierge answers questions, recommends vehicles, explains financing, compares models and books test drives around the clock — in English, French and Arabic.",
  },
];

export const locations = [
  {
    id: "new-york",
    name: "New York — Fifth Avenue",
    address: "850 Fifth Avenue, New York, NY 10065",
  },
  {
    id: "dubai",
    name: "Dubai — DIFC",
    address: "Gate Village 7, Dubai International Financial Centre",
  },
  {
    id: "london",
    name: "London — Mayfair",
    address: "12 Berkeley Square, London W1J 6BR",
  },
  {
    id: "miami",
    name: "Miami — Brickell",
    address: "900 Brickell Bay Drive, Miami, FL 33131",
  },
] as const;
