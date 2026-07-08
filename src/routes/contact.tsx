import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { Phone, MapPin, Clock, Instagram, Facebook, Send, Check } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { WHATSAPP_URL, PHONE, PHONE_TEL, ADDRESS, MAP_URL } from "@/lib/whatsapp";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Cakoo" },
      { name: "description", content: "Order, ask questions, or just say hello. Cakoo Bakery, Attock City." },
      { property: "og:title", content: "Contact Cakoo" },
      { property: "og:description", content: "We'd love to hear from you." },
    ],
  }),
  component: ContactPage,
});

function WhatsAppIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M20.52 3.48A11.94 11.94 0 0 0 12.05 0C5.5 0 .2 5.3.2 11.85c0 2.09.55 4.13 1.6 5.93L0 24l6.4-1.68a11.86 11.86 0 0 0 5.65 1.44h.01c6.55 0 11.85-5.3 11.85-11.85 0-3.17-1.24-6.15-3.39-8.43Z"/>
    </svg>
  );
}

function TikTok({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M19.6 6.3a5.3 5.3 0 0 1-3.2-1.1 5.3 5.3 0 0 1-2-3.7h-3.3v13.4a2.9 2.9 0 1 1-2.9-2.9c.3 0 .6.05.9.14V8.7a6.4 6.4 0 0 0-.9-.06 6.2 6.2 0 1 0 6.2 6.2V9.05a8.6 8.6 0 0 0 5.2 1.74V7.5c-.02 0-.02 0 0 0Z"/>
    </svg>
  );
}

function ContactPage() {
  const [sent, setSent] = useState(false);
  function onSubmit(e: FormEvent) {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 4000);
  }
  return (
    <div>
      <section className="mx-auto max-w-7xl px-5 pt-14 pb-10 text-center">
        <Reveal><span className="text-xs font-semibold tracking-[0.25em] text-gold uppercase">Get in Touch</span></Reveal>
        <Reveal delay={120}>
          <h1 className="mt-4 text-5xl md:text-6xl font-bold text-cream">We'd Love to Hear From You</h1>
        </Reveal>
        <Reveal delay={240}>
          <p className="mt-4 text-beige max-w-xl mx-auto">Order, ask questions, or just say hello.</p>
        </Reveal>
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-20 grid lg:grid-cols-2 gap-6">
        <Reveal>
          <div className="rounded-3xl bg-card border border-border/60 p-7 space-y-5 h-full">
            <a href={`tel:${PHONE_TEL}`} className="flex items-center gap-3 group">
              <span className="grid place-items-center h-10 w-10 rounded-full bg-gold/15 border border-gold/40">
                <Phone className="h-4 w-4 text-gold" />
              </span>
              <span className="text-cream group-hover:text-gold transition">{PHONE}</span>
            </a>
            <a href={MAP_URL} target="_blank" rel="noopener noreferrer" className="flex items-start gap-3 group">
              <span className="grid place-items-center h-10 w-10 rounded-full bg-gold/15 border border-gold/40 shrink-0">
                <MapPin className="h-4 w-4 text-gold" />
              </span>
              <span className="text-beige group-hover:text-gold transition">{ADDRESS}, 47010</span>
            </a>
            <div className="flex items-center gap-3">
              <span className="grid place-items-center h-10 w-10 rounded-full bg-gold/15 border border-gold/40">
                <Clock className="h-4 w-4 text-gold" />
              </span>
              <span className="text-cream">Open Daily · Closes 11 PM</span>
            </div>

            <div className="flex gap-3 pt-2">
              {[Instagram, Facebook, TikTok].map((Icon, i) => (
                <a key={i} href="#" className="grid place-items-center h-10 w-10 rounded-full border border-gold/60 text-gold transition-all duration-300 hover:scale-110 hover:rotate-6 hover:bg-gold/10">
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>

            <a href={MAP_URL} target="_blank" rel="noopener noreferrer" className="block relative rounded-2xl overflow-hidden border border-border/60 mt-4 aspect-[16/10] group">
              <svg viewBox="0 0 400 250" className="absolute inset-0 h-full w-full group-hover:scale-105 transition-transform duration-700" preserveAspectRatio="xMidYMid slice">
                <defs>
                  <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                    <path d="M40 0H0V40" fill="none" stroke="#2a2a2a" strokeWidth="0.5"/>
                  </pattern>
                </defs>
                <rect width="400" height="250" fill="#111111"/>
                <rect width="400" height="250" fill="url(#grid)"/>
                <path d="M0 130 Q100 100 200 140 T400 120" stroke="#2e2e2e" strokeWidth="8" fill="none"/>
                <path d="M100 0 L120 250" stroke="#252525" strokeWidth="4" fill="none"/>
                <path d="M280 0 L260 250" stroke="#252525" strokeWidth="4" fill="none"/>
              </svg>
              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-full animate-bounce-pin group-hover:animate-none">
                <div className="relative group-hover:-translate-y-2 transition-transform duration-300">
                  <div className="h-10 w-10 rounded-full bg-gold grid place-items-center shadow-[0_10px_30px_-8px] shadow-gold/70 group-hover:shadow-[0_15px_40px_-5px] group-hover:shadow-gold/80 transition-shadow">
                    <MapPin className="h-5 w-5 text-black" />
                  </div>
                  <div className="mt-1 whitespace-nowrap rounded-full bg-black border border-gold/40 px-3 py-1 text-xs text-gold">
                    Lala Rukh, B-180 Minar Road، Wah Cantt
                  </div>
                </div>
              </div>
            </a>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <div className="rounded-3xl bg-card border border-border/60 p-7 h-full">
            <form onSubmit={onSubmit} className="space-y-4">
              <div>
                <label className="text-sm text-beige">Name</label>
                <input required className="mt-1 w-full rounded-xl bg-input/60 border border-border px-4 py-3 text-cream outline-none transition focus:ring-2 focus:ring-gold focus:border-gold" />
              </div>
              <div>
                <label className="text-sm text-beige">Phone Number</label>
                <input required className="mt-1 w-full rounded-xl bg-input/60 border border-border px-4 py-3 text-cream outline-none transition focus:ring-2 focus:ring-gold focus:border-gold" />
              </div>
              <div>
                <label className="text-sm text-beige">Message</label>
                <textarea required rows={5} className="mt-1 w-full rounded-xl bg-input/60 border border-border px-4 py-3 text-cream outline-none transition focus:ring-2 focus:ring-gold focus:border-gold resize-none" />
              </div>
              <button type="submit" className="btn-gold w-full">
                {sent ? (<><Check className="h-4 w-4" /> Message sent</>) : (<><Send className="h-4 w-4" /> Send Message</>)}
              </button>
            </form>

            <div className="mt-5 pt-5 border-t border-border/60">
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="btn-gold w-full text-base">
                <WhatsAppIcon className="h-5 w-5" /> Order on WhatsApp
              </a>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
