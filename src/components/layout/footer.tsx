"use client";

import Link from "next/link";
import { MapPin, Phone, ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/lib/site";
import { scrollToTop } from "@/lib/scroll";

function InstagramIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function FacebookIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

function XIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M18.9 2H22l-6.8 7.8L23 22h-6.3l-4.9-6.4L6.2 22H3l7.3-8.3L1 2h6.4l4.4 5.9L18.9 2Zm-1.1 18.1h1.7L7.3 3.8H5.5l12.3 16.3Z" />
    </svg>
  );
}

function YoutubeIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M2.5 17a24.1 24.1 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.6 49.6 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.1 24.1 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.6 49.6 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
      <path d="m10 15 5-3-5-3z" />
    </svg>
  );
}

const COLUMNS = [
  {
    title: "Explore",
    links: [
      { label: "Inventory", href: "/inventory" },
      { label: "Luxury Collection", href: "/luxury-collection" },
      { label: "Electric Vehicles", href: "/electric" },
      { label: "Finance", href: "/finance" },
      { label: "Trade-In", href: "/trade-in" },
      { label: "Compare Cars", href: "/compare" },
    ],
  },
  {
    title: "Atelier",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Testimonials", href: "/testimonials" },
      { label: "Blog", href: "/blog" },
      { label: "Contact", href: "/contact" },
      { label: "Book Test Drive", href: "/book-test-drive" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="relative border-t border-white/10 bg-carbon">
      <div className="gold-hairline absolute inset-x-0 top-0" />
      <div className="container-lux pb-10 pt-20">
        <div className="grid gap-14 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div>
            <button onClick={() => scrollToTop()} className="flex items-center gap-3" aria-label="Back to top">
              <span className="flex h-10 w-10 items-center justify-center border border-gold/60 text-gold">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden>
                  <path d="M12 2L22 22H2L12 2Z" fill="currentColor" />
                  <path d="M12 9L17 22H7L12 9Z" fill="var(--color-carbon, #0b1120)" />
                </svg>
              </span>
              <span className="font-display text-3xl tracking-[0.18em] text-white">AURUM</span>
            </button>
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-white/50">
              An automotive atelier curating the world&apos;s most exceptional vehicles.
              Drive Excellence. Own Perfection.
            </p>
            <div className="mt-8 flex gap-3">
              {[
                { icon: InstagramIcon, label: "Instagram" },
                { icon: FacebookIcon, label: "Facebook" },
                { icon: XIcon, label: "X (Twitter)" },
                { icon: YoutubeIcon, label: "YouTube" },
              ].map(({ icon: Icon, label }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center border border-white/15 text-white/60 transition-all hover:border-gold hover:text-gold"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {COLUMNS.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <h3 className="eyebrow">{col.title}</h3>
              <ul className="mt-6 space-y-3.5">
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      className="group inline-flex items-center gap-1.5 text-sm text-white/60 transition-colors hover:text-gold"
                    >
                      {l.label}
                      <ArrowUpRight className="h-3 w-3 opacity-0 transition-opacity group-hover:opacity-100" />
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          <div>
            <h3 className="eyebrow">Concierge</h3>
            <ul className="mt-6 space-y-5 text-sm text-white/60">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                <span>
                  {siteConfig.address.street}
                  <br />
                  {siteConfig.address.city}, {siteConfig.address.region} {siteConfig.address.postalCode}
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0 text-gold" />
                <a href={`tel:${siteConfig.phone.replace(/[^+\d]/g, "")}`} className="hover:text-gold">
                  {siteConfig.phone}
                </a>
              </li>
              <li className="text-xs leading-relaxed text-white/40">
                Mon–Fri {siteConfig.hours.mondayFriday}
                <br />
                Sat {siteConfig.hours.saturday}
              </li>
            </ul>
            <Link
              href="/book-test-drive"
              className="mt-6 inline-flex h-11 items-center gap-2 border border-gold bg-gold/10 px-6 text-[11px] uppercase tracking-[0.24em] text-gold transition-all hover:bg-gold hover:text-primary"
            >
              Book a Test Drive
            </Link>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-[11px] uppercase tracking-[0.2em] text-white/35 md:flex-row">
          <p>© {new Date().getFullYear()} {siteConfig.legalName}. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-gold">Privacy</a>
            <a href="#" className="hover:text-gold">Terms</a>
            <a href="#" className="hover:text-gold">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
