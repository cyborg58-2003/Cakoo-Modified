import { createFileRoute, Link } from "@tanstack/react-router";
import { Reveal } from "@/components/Reveal";
import { Heart, Star, Sparkles, Smile } from "lucide-react";
import redVelvet from "@/assets/hero-red-velvet.jpg";
import chocolate from "@/assets/hero-chocolate.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Us — Cakoo" },
      { name: "description", content: "Learn about the journey and mission of Cakoo Bakery in Attock City." },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <div className="py-12 md:py-24 mx-auto max-w-7xl px-5">
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <div>
          <Reveal>
            <span className="text-xs font-semibold tracking-[0.25em] text-gold uppercase">
              Our Story
            </span>
          </Reveal>
          <Reveal delay={100}>
            <h1 className="mt-4 text-4xl md:text-5xl font-bold text-cream font-display leading-tight">
              Baking Dreams Into <span className="text-gold">Reality</span>
            </h1>
          </Reveal>
          <Reveal delay={200}>
            <p className="mt-6 text-beige leading-relaxed text-lg">
              At Cakoo, we believe that every cake tells a story. Established with a passion for baking, we source the premium ingredients to create handcrafted delights that make your celebrations unforgettable.
            </p>
          </Reveal>
          <Reveal delay={300}>
            <p className="mt-4 text-beige/80 leading-relaxed">
              Every detail is meticulously crafted in Attock City. From our signature chocolate fudge cakes to beautiful customized wedding designs, we put love, quality, and passion into every single bite.
            </p>
          </Reveal>

          <Reveal delay={400}>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link to="/menu" className="btn-gold">Explore Our Menu</Link>
              <Link to="/contact" className="btn-outline">Get in Touch</Link>
            </div>
          </Reveal>
        </div>

        <div className="relative h-[380px] md:h-[480px] w-full">
          <div className="absolute left-6 top-6 h-[80%] w-[70%] rounded-3xl overflow-hidden shadow-2xl border border-gold/20 z-10 animate-float">
            <img src={chocolate} alt="Chocolate Cake Prep" className="h-full w-full object-cover" />
          </div>
          <div className="absolute right-6 bottom-6 h-[70%] w-[65%] rounded-3xl overflow-hidden shadow-2xl border border-gold/20 animate-float" style={{ animationDelay: "2s" }}>
            <img src={redVelvet} alt="Red Velvet Cake Finish" className="h-full w-full object-cover" />
          </div>
        </div>
      </div>

      {/* CORE VALUES */}
      <div className="mt-24">
        <Reveal>
          <h2 className="text-3xl font-bold text-center text-cream font-display">Our Core Values</h2>
        </Reveal>
        <div className="mt-12 grid grid-cols-1 md:grid-cols-4 gap-6">
          {[
            { Icon: Heart, title: "Baked with Love", desc: "We put our heart and soul into every recipe." },
            { Icon: Star, title: "Premium Quality", desc: "Only real butter, chocolate, and fresh ingredients." },
            { Icon: Sparkles, title: "Creative Artistry", desc: "Turning your dream cake designs into reality." },
            { Icon: Smile, title: "Customer Delight", desc: "Your smiles are our greatest reward." },
          ].map(({ Icon, title, desc }, i) => (
            <Reveal key={title} delay={i * 100}>
              <div className="rounded-2xl border border-gold/15 bg-black p-6 text-center hover:border-gold/40 transition-colors duration-300">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-zinc-900 border border-gold/30">
                  <Icon className="h-5 w-5 text-gold" />
                </div>
                <h3 className="mt-4 text-cream font-semibold">{title}</h3>
                <p className="mt-2 text-beige/70 text-sm">{desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
}
