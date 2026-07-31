export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  readTime: string;
  image: string;
  author: string;
  authorRole: string;
  content: string[];
  featured?: boolean;
};

const image = (folder: string, file: string) => `/images/${folder}/${file}`;

export const posts: Post[] = [
  {
    slug: "the-art-of-owning-a-supercar",
    title: "The Art of Owning a Supercar",
    excerpt:
      "Beyond the acceleration figures lies a quieter pursuit — preservation, connection and the craft of choosing the machine that chooses you back.",
    category: "Ownership",
    date: "2026-07-18",
    readTime: "6 min read",
    image: image("blog", "porsche-black.jpg"),
    author: "Julian Cross",
    authorRole: "Automotive Editor",
    featured: true,
    content: [
      "There is a moment every enthusiast remembers — the first time they stood beside the car they would eventually own. Not the one they could afford, but the one they could not stop thinking about.",
      "Owning a supercar is a discipline disguised as a pleasure. Humidity, mileage, storage, provenance: the true connoisseur manages each with the same precision the engineers applied to the chassis.",
      "At AURUM, we believe provenance is everything. A documented service history, original paint, and a balanced ownership record transform a used car from a purchase into an heirloom.",
      "Our inspection process examines 212 points, from paint depth to chassis alignment. Every vehicle we curate must satisfy the standards we would demand for ourselves.",
      "The reward is not the speed. It is the certainty that what you drive is genuine, exceptional, and worthy of the garage you keep it in.",
    ],
  },
  {
    slug: "electric-grand-touring-begins",
    title: "Electric Grand Touring Has Begun",
    excerpt:
      "With 600+ kilometre ranges and 800-volt charging, the electric grand tourer has finally earned the name. Here is how the landscape shifted.",
    category: "Electric",
    date: "2026-07-02",
    readTime: "5 min read",
    image: image("blog", "bmw-blue.jpg"),
    author: "Elena Voss",
    authorRole: "EV Specialist",
    content: [
      "For a decade, range anxiety defined the electric conversation. Then the grand tourers arrived — long, low, and capable of crossing countries on a single charge.",
      "The EQS's 0.20 drag coefficient is the lowest of any production car ever built. Aerodynamics, not battery size, is the new battleground.",
      "Charging at 800 volts recovers 300 kilometres in fifteen minutes. Coffee, not inconvenience.",
      "The conclusion is inevitable: electric has ceased to be a compromise and become the most refined way to travel. Silence is the new horsepower.",
    ],
  },
  {
    slug: "turbo-s-vs-plaid-the-decider",
    title: "911 Turbo S vs Model S Plaid: The Decider",
    excerpt:
      "640 twin-turbo horses against 1,020 electric ones. We spent a week with both to answer the question every enthusiast is asking.",
    category: "Comparison",
    date: "2026-06-20",
    readTime: "7 min read",
    image: image("blog", "bmw-dark.jpg"),
    author: "Julian Cross",
    authorRole: "Automotive Editor",
    content: [
      "On paper it seems absurd — a 2.6-second Porsche against a 2.1-second Tesla. Numbers, however, are the least interesting part of the story.",
      "The Plaid's acceleration is an event: relentless, silent, almost unnatural. The Turbo S is an orchestra — engagement at every rev, feedback through every input.",
      "Charging and refuelling: the Tesla wins convenience; the Porsche wins the ritual.",
      "In the end, the choice is philosophical. Do you want to be transported, or to drive? AURUM happily sells both answers.",
    ],
  },
  {
    slug: "collecting-the-last-v12",
    title: "Collecting the Last of the V12s",
    excerpt:
      "As emissions legislation tightens, the naturally aspirated V12 enters its twilight. Why the Aventador SVJ is already a modern classic.",
    category: "Collectors",
    date: "2026-06-05",
    readTime: "6 min read",
    image: image("blog", "lambo-front.jpg"),
    author: "Marcus Hale",
    authorRole: "Collector Relations",
    content: [
      "Few sounds in engineering history rival a Lamborghini V12 at 8,500 rpm. It is a mechanical aria that electrification will never reproduce.",
      "The SVJ was the last of the line — the final, most extreme expression of a 60-year engine family. That is the definition of a future classic.",
      "Collectors are already securing low-mileage examples with full provenance. The window is closing.",
    ],
  },
  {
    slug: "why-certified-matters",
    title: "Why Certified Pre-Owned Matters",
    excerpt:
      "A luxury car is only as valuable as its documentation. Our 212-point certification process explained in plain language.",
    category: "Ownership",
    date: "2026-05-22",
    readTime: "5 min read",
    image: image("blog", "porsche-black.jpg"),
    author: "Elena Voss",
    authorRole: "EV Specialist",
    content: [
      "Certified pre-owned is not a label — it is a promise backed by process. Every AURUM-certified vehicle passes 212 inspection points.",
      "Paint depth analysis reveals hidden repairs. Chassis geometry proves accident-free history. Service records confirm genuine provenance.",
      "The result: residual value you can defend, and a warranty you can rely on. Certification is the difference between a car and a carefully chosen asset.",
    ],
  },
  {
    slug: "bespoke-bespoke-everything",
    title: "Bespoke, Bespoke, Bespoke",
    excerpt:
      "From a single stitch of leather to a forged wheel in your exact shade — how personal commissioning became the apex of automotive luxury.",
    category: "Luxury",
    date: "2026-05-08",
    readTime: "4 min read",
    image: image("blog", "bmw-blue.jpg"),
    author: "Marcus Hale",
    authorRole: "Collector Relations",
    content: [
      "A steering wheel can take forty hours of hand-stitching. A colour can take months of development. Bespoke is patience made visible.",
      "The world's most discerning buyers no longer choose from options lists — they commission. AURUM works with manufacturer ateliers to deliver cars that exist nowhere else.",
    ],
  },
];

export function getPost(slug: string) {
  return posts.find((p) => p.slug === slug);
}
