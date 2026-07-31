import type { Metadata, Viewport } from "next";
import { Bebas_Neue, Space_Grotesk, Inter } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { SmoothScroll } from "@/components/motion/smooth-scroll";
import { LuxuryCursor } from "@/components/motion/cursor";
import { LuxuryLoader } from "@/components/motion/loader";
import { siteConfig } from "@/lib/site";

const bebas = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-bebas",
  display: "swap",
});

const grotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-grotesk",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} Motors — Luxury Sports Cars, Supercars & Electric Vehicles`,
    template: `%s | ${siteConfig.name} Motors`,
  },
  description: siteConfig.description,
  keywords: [
    "luxury car dealership",
    "supercars for sale",
    "Porsche 911 Turbo S",
    "Ferrari",
    "Lamborghini",
    "McLaren",
    "electric vehicles",
    "sports cars",
    "luxury SUV",
    "exotic cars",
    "car financing",
    "trade in",
  ],
  authors: [{ name: siteConfig.legalName }],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteConfig.url,
    siteName: `${siteConfig.name} Motors`,
    title: `${siteConfig.name} Motors — Drive Excellence. Own Perfection.`,
    description: siteConfig.description,
    images: [
      {
        url: `${siteConfig.url}/images/hero/hero-main.jpg`,
        width: 1600,
        height: 900,
        alt: `${siteConfig.name} Motors luxury showroom`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} Motors — Luxury Automotive Atelier`,
    description: siteConfig.description,
    images: [`${siteConfig.url}/images/hero/hero-main.jpg`],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: siteConfig.url,
  },
};

export const viewport: Viewport = {
  themeColor: "#0b1120",
  width: "device-width",
  initialScale: 1,
};

const autoDealerJsonLd = {
  "@context": "https://schema.org",
  "@type": "AutoDealer",
  name: `${siteConfig.name} Motors`,
  description: siteConfig.description,
  url: siteConfig.url,
  telephone: siteConfig.phone,
  email: siteConfig.email,
  image: `${siteConfig.url}/images/hero/hero-main.jpg`,
  priceRange: "$$$",
  address: {
    "@type": "PostalAddress",
    streetAddress: siteConfig.address.street,
    addressLocality: siteConfig.address.city,
    addressRegion: siteConfig.address.region,
    postalCode: siteConfig.address.postalCode,
    addressCountry: siteConfig.address.country,
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 40.7648,
    longitude: -73.9712,
  },
  openingHours: ["Mo-Fr 09:00-20:00", "Sa 10:00-18:00"],
  sameAs: [
    siteConfig.social.instagram,
    siteConfig.social.facebook,
    siteConfig.social.youtube,
  ],
  areaServed: "Worldwide",
  makesOffer: "Luxury automobiles",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${bebas.variable} ${grotesk.variable} ${inter.variable}`}
    >
      <body className="bg-carbon font-body text-white antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(autoDealerJsonLd).replace(/</g, "\\u003c"),
          }}
        />
        <LuxuryLoader />
        <LuxuryCursor />
        <SmoothScroll>
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-gold focus:px-4 focus:py-2 focus:text-primary"
          >
            Skip to content
          </a>
          <Navbar />
          <main id="main">{children}</main>
          <Footer />
        </SmoothScroll>
      </body>
    </html>
  );
}
