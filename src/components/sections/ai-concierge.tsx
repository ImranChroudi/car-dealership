"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Send, Sparkles, Bot, Languages, Clock } from "lucide-react";
import { formatPrice } from "@/lib/utils";
import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/motion/reveal";
import { Magnetic } from "@/components/motion/magnetic";

type Msg = { role: "ai" | "user"; text: string };

const FEATURES = [
  "Answers any question instantly",
  "Recommends vehicles to your taste",
  "Books test drives in seconds",
  "Explains financing simply",
  "Compares vehicles side by side",
  "Available 24 / 7 — in English, Arabic & French",
];

function conciergeReply(input: string): string {
  const q = input.toLowerCase();
  if (q.includes("price") || q.includes("cost") || q.includes("finance"))
    return "Financing from 36 to 84 months is available, with rates from 3.9% for qualified buyers. The EQS 580, for example, starts at $134,000 — which can be less than $1,650/month on a 72-month plan. Shall I prepare a full quote?";
  if (q.includes("test drive") || q.includes("book") || q.includes("drive"))
    return "Wonderful. I can arrange a test drive at the Fifth Avenue showroom this afternoon, or at Mayfair tomorrow morning. Which location suits you — and would you prefer a Porsche or a Lamborghini waiting for you?";
  if (q.includes("electric") || q.includes("ev") || q.includes("tesla"))
    return "Our electric collection includes the Model S Plaid (1,020 HP, 637 km range), the Mercedes EQS 580, and the Audi e-tron GT. I'd recommend the e-tron GT for driving pleasure, and the EQS for ultimate serenity. Shall I compare them?";
  if (q.includes("fast") || q.includes("fastest") || q.includes("0-100"))
    return "The fastest car in our atelier is the Model S Plaid at 2.1s to 100 km/h, followed by the 911 Turbo S at 2.6s. For pure theatre, the Aventador SVJ is our collector's crown jewel. Which kind of speed speaks to you?";
  if (q.includes("turbo") || q.includes("porsche"))
    return `The 911 Turbo S is our best seller — 640 HP, 2.6s to 100 km/h, from ${formatPrice(241300)}. I can have a black example prepared for a test drive at your convenience.`;
  if (q.includes("hello") || q.includes("hi") || q.includes("hey"))
    return "Good day. Welcome to AURUM. I can recommend a vehicle, arrange a test drive, or explain financing — in English, Français, or العربية. How may I assist?";
  return "Understood. I can recommend vehicles from our collection of 500+, arrange an appointment, or explain any detail of ownership. What matters most to you — performance, luxury, or range?";
}

export function AIConcierge() {
  const reduce = useReducedMotion();
  const [messages, setMessages] = useState<Msg[]>([
    {
      role: "ai",
      text: "Welcome to AURUM. I'm your automotive concierge. Ask me about performance, financing, or book a test drive.",
    },
  ]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, typing]);

  function send() {
    const text = input.trim();
    if (!text || typing) return;
    setMessages((m) => [...m, { role: "user", text }]);
    setInput("");
    setTyping(true);
    setTimeout(() => {
      setMessages((m) => [...m, { role: "ai", text: conciergeReply(text) }]);
      setTyping(false);
    }, 900);
  }

  return (
    <section className="relative overflow-hidden py-24 md:py-32" id="ai-concierge">
      <div className="absolute inset-0 bg-gradient-to-b from-primary via-carbon to-carbon" aria-hidden />
      <div
        className="absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "radial-gradient(circle at 75% 30%, rgba(212,175,55,0.12), transparent 45%)",
        }}
        aria-hidden
      />

      <div className="container-lux relative">
        <div className="grid items-center gap-16 lg:grid-cols-2">
          <div>
            <SectionHeading
              eyebrow="AURUM Intelligence"
              title="Your Personal Automotive Concierge"
              description="An intelligent companion that knows every vehicle in our atelier — and everything about the art of owning one. Available around the clock, in the language you prefer."
            />

            <Reveal delay={0.2}>
              <ul className="mt-10 grid gap-3 sm:grid-cols-2">
                {FEATURES.map((f) => (
                  <li
                    key={f}
                    className="flex items-center gap-3 border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white/75"
                  >
                    <Sparkles className="h-4 w-4 shrink-0 text-gold" aria-hidden />
                    {f}
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={0.3}>
              <div className="mt-10 flex flex-wrap items-center gap-6 text-[11px] uppercase tracking-[0.24em] text-white/40">
                <span className="flex items-center gap-2">
                  <Languages className="h-4 w-4 text-gold" /> EN · FR · AR
                </span>
                <span className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-gold" /> Always on
                </span>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.15} direction="left">
            <div className="relative mx-auto w-full max-w-lg">
              <div className="absolute -inset-px bg-gradient-to-br from-gold/40 via-transparent to-white/10" aria-hidden />
              <div className="glass relative flex h-[560px] flex-col p-6">
                <div className="mb-6 flex items-center gap-3 border-b border-white/10 pb-5">
                  <div className="relative flex h-11 w-11 items-center justify-center">
                    <span className="absolute inset-0 animate-ping rounded-full bg-gold/30" aria-hidden />
                    <span className="relative flex h-11 w-11 items-center justify-center rounded-full border border-gold/50 bg-gold/10">
                      <Bot className="h-5 w-5 text-gold" aria-hidden />
                    </span>
                  </div>
                  <div>
                    <p className="font-heading text-sm font-semibold text-white">AURUM Concierge</p>
                    <p className="flex items-center gap-1.5 text-[11px] text-gold">
                      <span className="h-1.5 w-1.5 rounded-full bg-gold" aria-hidden />
                      Online now
                    </p>
                  </div>
                </div>

                <div ref={scrollRef} className="flex-1 space-y-4 overflow-y-auto pr-1">
                  <AnimatePresence initial={false}>
                    {messages.map((m, i) => (
                      <motion.div
                        key={i}
                        initial={reduce ? false : { opacity: 0, y: 12, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        transition={{ duration: 0.4 }}
                        className={
                          m.role === "ai"
                            ? "max-w-[85%] border border-white/10 bg-white/[0.05] px-4 py-3 text-sm leading-relaxed text-white/80"
                            : "ml-auto max-w-[85%] border border-gold/30 bg-gold/10 px-4 py-3 text-sm leading-relaxed text-gold-light"
                        }
                      >
                        {m.text}
                      </motion.div>
                    ))}
                  </AnimatePresence>
                  {typing && (
                    <div className="flex max-w-[85%] items-center gap-1.5 border border-white/10 bg-white/[0.05] px-4 py-3" aria-label="Concierge is typing">
                      {[0, 1, 2].map((i) => (
                        <motion.span
                          key={i}
                          className="h-1.5 w-1.5 rounded-full bg-gold"
                          animate={{ opacity: [0.2, 1, 0.2] }}
                          transition={{ repeat: Infinity, duration: 1, delay: i * 0.2 }}
                        />
                      ))}
                    </div>
                  )}
                </div>

                <form
                  className="mt-5 flex gap-2"
                  onSubmit={(e) => {
                    e.preventDefault();
                    send();
                  }}
                >
                  <label htmlFor="concierge-input" className="sr-only">
                    Ask the concierge
                  </label>
                  <input
                    id="concierge-input"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Ask about performance, financing, a test drive…"
                    className="h-12 flex-1 border border-white/15 bg-carbon/60 px-4 text-sm text-white placeholder:text-white/35 focus:border-gold focus:outline-none"
                  />
                  <Magnetic>
                    <button
                      type="submit"
                      aria-label="Send message"
                      className="flex h-12 w-12 items-center justify-center bg-gold text-primary transition-colors hover:bg-gold-light disabled:opacity-50"
                      disabled={!input.trim() || typing}
                    >
                      <Send className="h-4 w-4" aria-hidden />
                    </button>
                  </Magnetic>
                </form>

                <div className="mt-4 flex flex-wrap gap-2">
                  {["Book a test drive", "Compare Turbo S vs Plaid", "Financing for the EQS"].map((chip) => (
                    <button
                      key={chip}
                      onClick={() => {
                        setInput(chip);
                      }}
                      className="border border-white/15 px-3 py-1.5 text-[11px] text-white/55 transition-colors hover:border-gold hover:text-gold"
                    >
                      {chip}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
