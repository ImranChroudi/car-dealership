"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Menu, Phone, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { siteConfig } from "@/lib/site";
import { Magnetic } from "@/components/motion/magnetic";
import { scrollToTop } from "@/lib/scroll";

const NAV = [
  { label: "Inventory", href: "/inventory" },
  { label: "Collection", href: "/luxury-collection" },
  { label: "Electric", href: "/electric" },
  { label: "Finance", href: "/finance" },
  { label: "Trade-In", href: "/trade-in" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const reduce = useReducedMotion();
  const [prevPath, setPrevPath] = useState(pathname);

  if (prevPath !== pathname) {
    setPrevPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    if (open && window.__lenis) window.__lenis.stop();
    if (!open && window.__lenis) window.__lenis.start();
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-500",
          scrolled
            ? "border-b border-white/10 bg-carbon/80 backdrop-blur-xl"
            : "border-b border-transparent bg-transparent"
        )}
      >
        <div className="container-lux flex h-20 items-center justify-between gap-8">
          <Link
            href="/"
            onClick={() => scrollToTop()}
            className="group relative z-10 flex items-center gap-3"
            aria-label="AURUM Motors home"
          >
            <span className="flex h-9 w-9 items-center justify-center border border-gold/60 text-gold transition-colors group-hover:bg-gold group-hover:text-primary">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
                <path d="M12 2L22 22H2L12 2Z" fill="currentColor" />
                <path d="M12 9L17 22H7L12 9Z" fill="var(--color-carbon, #0b1120)" />
              </svg>
            </span>
            <span className="flex flex-col leading-none">
              <span className="font-display text-2xl tracking-[0.2em] text-white">
                AURUM
              </span>
              <span className="text-[8px] uppercase tracking-[0.4em] text-gold">
                Automotive Atelier
              </span>
            </span>
          </Link>

          <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "relative text-[11px] uppercase tracking-[0.24em] transition-colors hover:text-gold",
                  pathname === item.href ? "text-gold" : "text-white/70"
                )}
              >
                {item.label}
                <span
                  className={cn(
                    "absolute -bottom-1.5 left-0 h-px bg-gold transition-all duration-300",
                    pathname === item.href ? "w-full" : "w-0"
                  )}
                />
              </Link>
            ))}
          </nav>

          <div className="hidden items-center gap-4 lg:flex">
            <a
              href={`tel:${siteConfig.phone.replace(/[^+\d]/g, "")}`}
              className="hidden items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-white/60 transition-colors hover:text-gold xl:flex"
            >
              <Phone className="h-3.5 w-3.5 text-gold" />
              {siteConfig.phone}
            </a>
            <Magnetic>
              <Link
                href="/book-test-drive"
                className="inline-flex h-11 items-center gap-2 border border-gold bg-gold/10 px-6 text-[11px] uppercase tracking-[0.24em] text-gold transition-all hover:bg-gold hover:text-primary"
              >
                Book Test Drive
              </Link>
            </Magnetic>
          </div>

          <button
            onClick={() => setOpen((v) => !v)}
            className="relative z-10 flex h-11 w-11 items-center justify-center border border-white/15 text-white transition-colors hover:border-gold hover:text-gold lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-40 flex flex-col justify-end bg-carbon/95 backdrop-blur-xl"
          >
            <nav className="container-lux flex flex-col gap-1 pb-16 pt-32" aria-label="Mobile">
              {NAV.map((item, i) => (
                <motion.div
                  key={item.href}
                  initial={reduce ? false : { x: -40, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.15 + i * 0.06, duration: 0.5 }}
                >
                  <Link
                    href={item.href}
                    className="group flex items-baseline gap-4 border-b border-white/10 py-4"
                  >
                    <span className="font-display text-xs text-gold">
                      0{i + 1}
                    </span>
                    <span className="font-display text-4xl uppercase tracking-wide text-white transition-colors group-hover:text-gold sm:text-5xl">
                      {item.label}
                    </span>
                  </Link>
                </motion.div>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
