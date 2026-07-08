import { createFileRoute } from "@tanstack/react-router";
import { Reveal } from "@/components/Reveal";
import { ProductCard } from "@/components/ProductCard";
import { specialCakes } from "@/lib/menu-data";
import { WHATSAPP_URL } from "@/lib/whatsapp";
import pistachio from "@/assets/hero-pistachio.jpg";
import mud from "@/assets/cake-mud.jpg";

export const Route = createFileRoute("/special-cakes")({
  head: () => ({
    meta: [
      { title: "Special Cakes — Cakoo" },
      { name: "description", content: "Cakoo's signature creations: pistachio, mud, lava, tiramisu, salted caramel." },
      { property: "og:title", content: "Cakoo Special Cakes" },
      { property: "og:description", content: "Our chef's finest and most-loved creations." },
    ],
  }),
  component: SpecialCakes,
});

function WhatsAppIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M20.52 3.48A11.94 11.94 0 0 0 12.05 0C5.5 0 .2 5.3.2 11.85c0 2.09.55 4.13 1.6 5.93L0 24l6.4-1.68a11.86 11.86 0 0 0 5.65 1.44h.01c6.55 0 11.85-5.3 11.85-11.85 0-3.17-1.24-6.15-3.39-8.43Z"/>
    </svg>
  );
}

function SpecialCakes() {
  return (
    <div>
      <section className="mx-auto max-w-7xl px-5 pt-14 pb-10 text-center">
        <Reveal>
          <span className="text-xs font-semibold tracking-[0.25em] text-gold uppercase">Signature Creations</span>
        </Reveal>
        <Reveal delay={120}>
          <h1 className="mt-4 text-5xl md:text-6xl font-bold text-cream">Cakoo Special Cakes</h1>
        </Reveal>
        <Reveal delay={240}>
          <p className="mt-4 text-beige max-w-xl mx-auto">Our chef's finest and most-loved creations.</p>
        </Reveal>
      </section>

      <section className="mx-auto max-w-7xl px-5">
        <Reveal>
          <div className="relative rounded-3xl overflow-hidden border border-gold/30 grid grid-cols-2">
            <div className="relative aspect-[16/10] overflow-hidden">
              <img src={pistachio} alt="Pistachio" className="h-full w-full object-cover animate-ken-burns" />
            </div>
            <div className="relative aspect-[16/10] overflow-hidden">
              <img src={mud} alt="Mud cake" className="h-full w-full object-cover animate-ken-burns" style={{ animationDelay: "2s" }} />
            </div>
            <div className="absolute top-6 left-6 rounded-full bg-gold px-5 py-2 text-black font-bold shadow-[0_10px_30px_-10px] shadow-gold/60">
              Chef's Choice
            </div>
          </div>
        </Reveal>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {specialCakes.map((p, i) => (
          <Reveal key={p.name} delay={i * 80}>
            <ProductCard product={p} />
          </Reveal>
        ))}
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-16">
        <Reveal>
          <div className="rounded-3xl bg-black border border-gold/30 p-8 md:p-12 text-center" style={{ boxShadow: "0 0 60px -20px #ffbf0030" }}>
            <h3 className="text-3xl md:text-4xl font-bold text-cream">
              Want something <span className="text-gold">custom?</span>
            </h3>
            <p className="mt-3 text-beige max-w-lg mx-auto">
              We'd love to bake your dream cake.
            </p>
            <div className="mt-6 flex justify-center">
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="btn-gold animate-pulse-gold">
                <WhatsAppIcon /> Order on WhatsApp
              </a>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
