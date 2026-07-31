export const siteConfig = {
  name: "AURUM",
  legalName: "AURUM Motors",
  tagline: "Drive Excellence. Own Perfection.",
  description:
    "AURUM Motors is a luxury automotive atelier curating exceptional sports cars, supercars, grand tourers, SUVs and electric vehicles for those who demand the extraordinary.",
  url: "https://aurummotors.com",
  phone: "+1 (212) 555-0147",
  email: "concierge@aurummotors.com",
  address: {
    street: "850 Fifth Avenue",
    city: "New York",
    region: "NY",
    country: "USA",
    postalCode: "10065",
  },
  hours: {
    mondayFriday: "9:00 AM – 8:00 PM",
    saturday: "10:00 AM – 6:00 PM",
    sunday: "By appointment",
  },
  social: {
    instagram: "https://instagram.com",
    facebook: "https://facebook.com",
    twitter: "https://twitter.com",
    youtube: "https://youtube.com",
  },
} as const;

export type NavItem = { label: string; href: string };
