import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { 
  ArrowRight, 
  ArrowLeft,
  Cake, 
  Leaf, 
  Cookie, 
  Crown, 
  Truck, 
  Gift, 
  Phone, 
  Sparkles,
  ChevronLeft,
  ChevronRight,
  ShoppingBag
} from "lucide-react";
import { useCart } from "@/lib/cart-context";
import { Reveal } from "@/components/Reveal";
import { ProductCard } from "@/components/ProductCard";
import { WHATSAPP_URL, PHONE } from "@/lib/whatsapp";
import redVelvet from "@/assets/hero-red-velvet.jpg";
import chocolate from "@/assets/hero-chocolate.jpg";
import pistachio from "@/assets/hero-pistachio.jpg";
import lotus from "@/assets/cake-lotus.jpg";
import ferrero from "@/assets/cake-ferrero.jpg";
import heroBg from "@/assets/hero-bg.png";
import { 
  cakesWorld, 
  specialCakes, 
  donutList, 
  brownieList,
  macaronsCookies,
  muffinsTarts 
} from "@/lib/menu-data";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Cakoo — Freshly Baked Premium Cakes in Attock City" },
      { name: "description", content: "Indulge in premium cakes & desserts, made with love in Attock City. Order on WhatsApp." },
      { property: "og:title", content: "Cakoo — Premium Cakes & Desserts" },
      { property: "og:description", content: "Freshly baked, beautifully made cakes in Attock City." },
    ],
  }),
  component: Home,
});

function WhatsAppIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M20.52 3.48A11.94 11.94 0 0 0 12.05 0C5.5 0 .2 5.3.2 11.85c0 2.09.55 4.13 1.6 5.93L0 24l6.4-1.68a11.86 11.86 0 0 0 5.65 1.44h.01c6.55 0 11.85-5.3 11.85-11.85 0-3.17-1.24-6.15-3.39-8.43Z"/>
    </svg>
  );
}

const categories = [
  { name: "Cakes", image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=120&fit=crop&q=80" },
  { name: "Cupcakes", image: "https://images.unsplash.com/photo-1587314168485-3236d6710814?w=120&fit=crop&q=80" },
  { name: "Cheesecakes", image: "https://images.unsplash.com/photo-1524351199679-46cddf530c04?w=120&fit=crop&q=80" },
  { name: "Brownies", image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=120&fit=crop&q=80" },
  { name: "Donuts", image: "https://images.unsplash.com/photo-1551024601-bec78aea704b?w=120&fit=crop&q=80" },
  { name: "Pastries", image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=120&fit=crop&q=80" },
];

const signatureProducts = [
  {
    name: "Chocolate Truffle",
    price: "Rs. 2,450",
    description: "Rich chocolate sponge with silky truffle cream.",
    image: chocolate,
    rating: "4.9",
    reviews: "320",
    waLink: "Hi! I'd like to order the Chocolate Truffle Cake."
  },
  {
    name: "Lotus Biscoff Cake",
    price: "Rs. 2,590",
    description: "Delicious layers of biscoff spread, cookie crumbles and cheese cream.",
    image: lotus,
    rating: "4.8",
    reviews: "280",
    waLink: "Hi! I'd like to order the Lotus Biscoff Cake."
  },
  {
    name: "Pistachio Cake",
    price: "Rs. 2,850",
    description: "Nutty, buttery layers with silky pistachio cream.",
    image: pistachio,
    rating: "4.9",
    reviews: "190",
    waLink: "Hi! I'd like to order the Pistachio Cake."
  }
];

const testimonials = [
  {
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=80&fit=crop&auto=format&q=80",
    name: "Ayesha Khan",
    quote: "The chocolate truffle cake was absolutely amazing! Best in Attock.",
    highlight: "Best in Attock."
  },
  {
    avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=80&fit=crop&auto=format&q=80",
    name: "Usman Ali",
    quote: "Perfect cake for our anniversary. Taste, presentation, everything 10/10!",
    highlight: "Everything 10/10!"
  },
  {
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=80&fit=crop&auto=format&q=80",
    name: "Sarah Ahmed",
    quote: "Fresh, soft, and not too sweet. Exactly how we like it!",
    highlight: "Exactly how we like it!"
  },
  {
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&fit=crop&auto=format&q=80",
    name: "Bilal Malik",
    quote: "Highly recommend the Lotus Biscoff cake. Truly premium quality.",
    highlight: "Highly Recommended!"
  }
];

function Home() {
  const { addToCart } = useCart();
  const [activeCategory, setActiveCategory] = useState("Cakes");
  const [sigIndex, setSigIndex] = useState(0);
  const [testiIndex, setTestiIndex] = useState(0);

  // Switch category products dynamically
  const getCategoryItems = (cat: string) => {
    switch (cat) {
      case "Cakes":
        return [
          { name: "Ferrero Rocher Cake", price: "Rs. 2,480", image: ferrero, rating: "4.8" },
          { name: "Red Velvet Cake", price: "Rs. 2,150", image: redVelvet, rating: "4.9" },
          { name: "Lotus Biscoff Cake", price: "Rs. 2,590", image: lotus, rating: "4.8" },
          { name: "Nutella Cake", price: "Rs. 2,750", image: chocolate, rating: "4.9" },
        ];
      case "Cupcakes":
        return muffinsTarts.filter(p => p.name.toLowerCase().includes("cup") || p.name.toLowerCase().includes("muffin")).slice(0, 4).map(p => ({ ...p, rating: "4.8" }));
      case "Cheesecakes":
        return specialCakes.filter(p => p.name.toLowerCase().includes("cheese") || p.name.toLowerCase().includes("caramel")).slice(0, 4).map(p => ({ ...p, rating: "4.9" }));
      case "Brownies":
        return brownieList.slice(0, 4).map(p => ({ ...p, rating: "4.8" }));
      case "Donuts":
        return donutList.slice(0, 4).map(p => ({ ...p, rating: "4.9" }));
      case "Pastries":
        return macaronsCookies.slice(0, 4).map(p => ({ ...p, rating: "4.8" }));
      default:
        return [];
    }
  };

  const currentCategoryProducts = getCategoryItems(activeCategory);

  // Testimonials cycling logic (infinitely shifts cards on desktop, slides on mobile)
  const nextTesti = () => {
    setTestiIndex((prev) => (prev + 1) % testimonials.length);
  };
  
  const prevTesti = () => {
    setTestiIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const visibleTestimonials = [
    testimonials[(testiIndex) % testimonials.length],
    testimonials[(testiIndex + 1) % testimonials.length],
    testimonials[(testiIndex + 2) % testimonials.length],
  ];

  return (
    <>
      {/* HERO — Luxury Asymmetric Editorial Split */}
      <section
        className="relative overflow-hidden h-[80svh] md:h-[100svh] min-h-[480px] md:min-h-[580px] max-h-[920px]"
      >

        {/* ── MOBILE: Full-bleed background ─────────────────── */}
        <div className="absolute inset-0 md:hidden">
          <img
            src={chocolate}
            alt=""
            aria-hidden="true"
            className="h-full w-full object-cover object-[50%_30%]"
          />
          {/* Heavy overlay — top dark, mid shows image, bottom very dark */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/35 to-black/95" />
          {/* Strong bottom fade to next section — no bleed */}
          <div className="absolute bottom-0 inset-x-0 h-56 bg-gradient-to-t from-background via-background/70 to-transparent" />
        </div>

        {/* ── DESKTOP: Asymmetric split grid ────────────────── */}
        <div
          className="hidden md:grid h-full"
          style={{ gridTemplateColumns: "46% 54%" }}
        >
          {/* LEFT – Dark editorial panel */}
          <div className="relative bg-black flex flex-col py-12 px-10 lg:px-14 xl:px-20 overflow-hidden border-r border-gold/10">
            {/* Ghost decorative numeral — pure atmosphere */}
            <div
              aria-hidden="true"
              className="absolute -right-2 top-2 font-display font-black text-cream/[0.04] select-none pointer-events-none leading-none"
              style={{ fontSize: "clamp(100px, 17vw, 200px)" }}
            >01</div>

            {/* Eyebrow row */}
            <div className="flex items-center gap-3 z-10">
              <div className="w-8 h-[1px] bg-gold shrink-0" />
              <span className="text-[10px] font-bold tracking-[0.28em] text-gold/80 uppercase">
                Wah Cantt's Finest Bakery
              </span>
            </div>

            {/* Headline — full vertical center */}
            <div className="flex-1 flex flex-col justify-center z-10">
              <Reveal delay={60}>
                <h1
                  className="font-display font-black text-cream tracking-tight mt-2"
                  style={{ fontSize: "clamp(2.8rem, 5vw, 5.5rem)", lineHeight: 1.0 }}
                >
                  Every<br />
                  Bite,<br />
                  <span className="italic font-bold text-gold">a Memory.</span>
                </h1>
              </Reveal>

              {/* Accent separator */}
              <div className="mt-6 w-16 h-[1px] bg-gold/25" />

              <Reveal delay={180}>
                <p className="mt-4 text-beige/50 text-[13px] leading-[1.8] max-w-[28ch]">
                  Handcrafted cakes &amp; desserts, baked fresh every morning — for those who deserve the finest.
                </p>
              </Reveal>

              <Reveal delay={260}>
                <div className="mt-8 flex flex-wrap gap-3">
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-gold py-3 px-6 text-sm font-bold tracking-wide flex items-center gap-2"
                  >
                    <WhatsAppIcon className="h-[18px] w-[18px]" />
                    Order on WhatsApp
                  </a>
                  <a
                    href="#categories"
                    className="btn-outline py-3 px-6 text-sm font-bold tracking-wide flex items-center gap-2"
                  >
                    View Menu <ArrowRight className="h-4 w-4" />
                  </a>
                </div>
              </Reveal>
            </div>

            {/* Stats bar — pinned to bottom of left panel */}
            <Reveal delay={360}>
              <div className="border-t border-white/8 pt-5 flex items-center z-10">
                {[
                  { val: "4.9★", sub: "Rating" },
                  { val: "2K+", sub: "Customers" },
                  { val: "Fresh", sub: "Baked Daily" },
                ].map(({ val, sub }, i) => (
                  <div key={sub} className="flex items-center">
                    {i > 0 && <div className="mx-5 h-8 w-[1px] bg-white/10" />}
                    <div>
                      <div className="text-base font-bold text-cream font-display">{val}</div>
                      <div className="text-[10px] text-beige/40 uppercase tracking-widest mt-0.5">{sub}</div>
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>

            {/* Scroll dot — bottom-left of left panel */}
            <div className="absolute bottom-6 left-10 flex flex-col items-center gap-1.5 text-beige/25">
              <div className="w-4 h-7 rounded-full border border-white/15 flex justify-center pt-1.5">
                <span className="w-0.5 h-1.5 rounded-full bg-gold/60 animate-bounce" />
              </div>
              <span className="text-[8px] uppercase tracking-[0.35em]">Scroll</span>
            </div>
          </div>

          {/* RIGHT – Full-bleed cake photography */}
          <div className="relative overflow-hidden">
            <img
              src={chocolate}
              alt="Signature Chocolate Cake"
              className="h-full w-full object-cover object-center"
            />
            {/* Left edge dissolves into the dark panel */}
            <div className="absolute inset-y-0 left-0 w-28 bg-gradient-to-r from-black to-transparent" />
            {/* Bottom fades to page background */}
            <div className="absolute inset-x-0 bottom-0 h-52 bg-gradient-to-t from-background to-transparent" />
            {/* Subtle top vignette */}
            <div className="absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-black/40 to-transparent" />

            {/* Floating product card — anchored bottom-right */}
            <div className="absolute bottom-20 right-6 bg-black/80 backdrop-blur-lg border border-gold/20 rounded-2xl px-5 py-4 shadow-[0_20px_60px_rgba(0,0,0,0.7)]">
              <div className="text-[9px] text-gold/70 uppercase tracking-[0.22em] mb-1.5">Today's Signature</div>
              <div className="text-cream font-bold text-[15px] font-display">Chocolate Drip Cake</div>
              <div className="text-beige/50 text-[11px] mt-0.5">Custom orders available →</div>
            </div>
          </div>
        </div>

        {/* ── MOBILE: Content anchored to bottom ────────────── */}
        <div className="md:hidden relative z-10 h-full flex flex-col justify-end px-6 pb-10 safe-bottom">
          <Reveal>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-6 h-[1px] bg-gold shrink-0" />
              <span className="text-[10px] font-bold tracking-[0.25em] text-gold/80 uppercase">
                Wah Cantt's Finest Bakery
              </span>
            </div>
          </Reveal>

          <Reveal delay={80}>
            <h1
              className="font-display font-black text-cream tracking-tight"
              style={{ fontSize: "clamp(2.4rem, 11vw, 3.8rem)", lineHeight: 1.05 }}
            >
              Every Bite,<br />
              <span className="italic font-bold text-gold">a Memory.</span>
            </h1>
          </Reveal>

          <Reveal delay={160}>
            <p className="mt-3 text-beige/60 text-sm leading-relaxed max-w-[30ch]">
              Handcrafted cakes &amp; desserts, baked fresh every day.
            </p>
          </Reveal>

          <Reveal delay={240}>
            <div className="mt-5 flex gap-3">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold py-3 px-5 text-sm font-bold flex items-center gap-2 flex-1 justify-center"
              >
                <WhatsAppIcon className="h-4 w-4" /> WhatsApp
              </a>
              <a
                href="#categories"
                className="btn-outline py-3 px-5 text-sm font-bold flex items-center gap-2 flex-1 justify-center"
              >
                View Menu
              </a>
            </div>
          </Reveal>

          <Reveal delay={320}>
            <div className="mt-5 flex items-center gap-4 text-beige/40 text-xs">
              <span>★ 4.9</span>
              <span className="h-3 w-[1px] bg-white/15" />
              <span>2,000+ Customers</span>
              <span className="h-3 w-[1px] bg-white/15" />
              <span>Fresh Daily</span>
            </div>
          </Reveal>
        </div>
      </section>

      {/* All remaining sections share a flex-col gap container */}
      <div className="flex flex-col gap-16 md:gap-24">
      {/* FEATURE ROW (4 items) */}
      <section className="hidden md:block mx-auto w-full max-w-7xl px-5">
        <div className="rounded-[2rem] bg-black/90 border border-gold/15 p-8 grid grid-cols-4 gap-6 shadow-[0_15px_40px_rgba(0,0,0,0.7)]">
          {[
            { Icon: Cookie, title: "Fresh Daily", text: "Baked in-house every morning." },
            { Icon: Leaf, title: "Premium Ingredients", text: "Real butter, chocolate and cream." },
            { Icon: Truck, title: "Same-Day Delivery", text: "Fast & reliable delivery across Attock." },
            { Icon: Gift, title: "Custom Orders", text: "Your dream cake, made to order." },
          ].map(({ Icon, title, text }, i) => (
            <Reveal key={title} delay={i * 120}>
              <div className="flex items-center gap-4 border-r last:border-0 border-white/5 pr-4 last:pr-0">
                <div className="grid place-items-center h-12 w-12 rounded-full bg-black border border-gold/40 shrink-0">
                  <Icon className="h-5 w-5 text-gold" />
                </div>
                <div>
                  <h3 className="text-cream text-base font-bold font-display">{title}</h3>
                  <p className="text-beige/70 text-xs mt-1 leading-normal">{text}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* EXPLORE OUR COLLECTION */}
      <section id="categories" className="mx-auto w-full max-w-7xl px-5">
        <Reveal>
          <div className="flex flex-col items-center justify-center gap-2 mb-10">
            <div className="flex items-center gap-4 w-full max-w-[280px] xs:max-w-xs sm:max-w-md">
              <span className="h-[1px] flex-1 bg-white/10" />
              <Crown className="h-5 w-5 text-gold shrink-0 animate-pulse-gold" />
              <span className="h-[1px] flex-1 bg-white/10" />
            </div>
            <h2 className="text-2xl md:text-3.5xl font-bold text-cream font-display text-center uppercase tracking-wide">
              Explore Our Collection
            </h2>
          </div>
        </Reveal>

        <div className="grid grid-cols-3 md:grid-cols-6 gap-4">
          {categories.map((cat, i) => {
            const isActive = activeCategory === cat.name;
            return (
              <Reveal key={cat.name} delay={i * 80}>
                <button
                  onClick={() => setActiveCategory(cat.name)}
                  className={`w-full group cursor-pointer rounded-2xl border p-4 flex flex-col items-center justify-center text-center transition-all duration-300 ${
                    isActive 
                      ? "border-gold bg-gold/5 shadow-[0_8px_24px_-6px_rgba(197,160,89,0.3)] text-gold" 
                      : "border-border/40 bg-card/30 hover:border-gold/40 hover:bg-card/50 text-cream/90"
                  }`}
                >
                  <div className="w-14 h-14 rounded-full overflow-hidden border border-gold/15 mb-3 group-hover:scale-105 transition-transform duration-300">
                    <img src={cat.image} alt={cat.name} className="h-full w-full object-cover" />
                  </div>
                  <span className="text-xs font-bold uppercase tracking-wider">
                    {cat.name}
                  </span>
                </button>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* SIGNATURE COLLECTION (Featured product slider) */}
      <section className="mx-auto w-full max-w-7xl px-5">
        <div className="grid md:grid-cols-5 gap-8 items-center">
          <div className="md:col-span-2">
            <Reveal>
              <span className="text-[10px] font-bold tracking-[0.25em] text-gold uppercase">
                Our Signature Collection
              </span>
            </Reveal>
            <Reveal delay={100}>
              <h2 className="mt-3 text-3xl md:text-4.5xl font-bold text-cream font-display leading-tight">
                A Collection of<br/>Irresistible Flavors
              </h2>
            </Reveal>
            <Reveal delay={200}>
              <p className="mt-4 text-beige text-sm md:text-base leading-relaxed">
                Every cake is a masterpiece, crafted with passion and the finest ingredients to ensure a melt-in-your-mouth flavor experience.
              </p>
            </Reveal>
            <Reveal delay={300}>
              <div className="mt-6">
                <Link to="/menu" className="btn-outline inline-flex py-2 px-5 text-sm gap-2">
                  View All Cakes <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </Reveal>
          </div>

          <div className="md:col-span-3">
            <Reveal duration={800}>
              <div className="rounded-3xl border border-border/50 bg-card/50 p-5 md:p-6 shadow-2xl transition-all duration-300">
                <div className="flex flex-col sm:flex-row items-center gap-6">
                  {/* Image */}
                  <div className="relative w-full sm:w-[220px] aspect-square rounded-2xl overflow-hidden shadow-lg border border-gold/15 shrink-0 animate-float">
                    <img 
                      src={signatureProducts[sigIndex].image} 
                      alt={signatureProducts[sigIndex].name} 
                      className="h-full w-full object-cover transition-opacity duration-300" 
                    />
                    <span className="absolute top-3 left-3 rounded-full bg-gold px-2.5 py-0.5 text-[9px] font-bold text-black uppercase tracking-wider">
                      Best Seller
                    </span>
                  </div>
                  
                  {/* Content */}
                  <div className="w-full flex flex-col gap-3">
                    <div>
                      <h3 className="text-2xl font-bold text-cream font-display transition-colors duration-300">
                        {signatureProducts[sigIndex].name}
                      </h3>
                      <p className="text-xs text-beige/70 mt-1">{signatureProducts[sigIndex].description}</p>
                    </div>

                    <div className="flex items-center gap-1.5 text-xs text-beige/80">
                      <div className="flex gap-0.5 text-gold">
                        {[...Array(5)].map((_, i) => (
                          <svg key={i} className="h-3.5 w-3.5 fill-current" viewBox="0 0 20 20">
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                          </svg>
                        ))}
                      </div>
                      <span className="font-bold text-cream">{signatureProducts[sigIndex].rating}</span>
                      <span className="text-beige/40">({signatureProducts[sigIndex].reviews})</span>
                    </div>

                    <div className="text-gold font-bold text-xl mt-1">{signatureProducts[sigIndex].price}</div>

                    <button 
                      onClick={() => addToCart({
                        name: signatureProducts[sigIndex].name,
                        price: signatureProducts[sigIndex].price,
                        image: signatureProducts[sigIndex].image
                      })}
                      className="btn-gold py-2.5 px-5 text-sm font-semibold flex items-center justify-center gap-2 w-fit mt-2 cursor-pointer"
                    >
                      <ShoppingBag className="h-4 w-4" /> Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Slider Dots */}
            <div className="flex justify-center gap-2 mt-5">
              {signatureProducts.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setSigIndex(index)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    sigIndex === index ? "w-6 bg-gold" : "w-2 bg-white/20 hover:bg-white/40"
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* POPULAR PRODUCTS GRID (updates dynamically on category selection) */}
      <section className="mx-auto w-full max-w-7xl px-5">
        <Reveal>
          <div className="flex flex-col items-center justify-center gap-2 mb-10">
            <div className="flex items-center gap-4 w-full max-w-[280px] xs:max-w-xs sm:max-w-md">
              <span className="h-[1px] bg-white/10 flex-1" />
              <Crown className="h-5 w-5 text-gold shrink-0 animate-pulse-gold" />
              <span className="h-[1px] bg-white/10 flex-1" />
            </div>
            <h2 className="text-2xl md:text-3.5xl font-bold text-cream font-display text-center uppercase tracking-wide">
              Popular {activeCategory === "Cakes" ? "Cakes" : activeCategory}
            </h2>
          </div>
        </Reveal>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {currentCategoryProducts.map((p, i) => (
            <Reveal key={p.name} delay={i * 100}>
              <ProductCard product={p} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* WHY CAKOO? (4 Columns) */}
      <section className="mx-auto w-full max-w-7xl px-5">
        <Reveal>
          <div className="flex flex-col items-center justify-center gap-2 mb-12">
            <div className="flex items-center gap-4 w-full max-w-[280px] xs:max-w-xs sm:max-w-md">
              <span className="h-[1px] bg-white/10 flex-1" />
              <Crown className="h-5 w-5 text-gold shrink-0" />
              <span className="h-[1px] bg-white/10 flex-1" />
            </div>
            <h2 className="text-2xl md:text-3.5xl font-bold text-cream font-display text-center uppercase tracking-wide">
              Why Cakoo?
            </h2>
          </div>
        </Reveal>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          {[
            { Icon: Cookie, title: "100% Fresh", desc: "Baked fresh every day just for you." },
            { Icon: Leaf, title: "Premium Quality", desc: "We use only the finest ingredients." },
            { Icon: Sparkles, title: "Made with Love", desc: "Every cake is handcrafted with passion." },
            { Icon: Cake, title: "Customer First", desc: "Your satisfaction is our priority." },
          ].map(({ Icon, title, desc }, i) => (
            <Reveal key={title} delay={i * 100}>
              <div className="text-center group border border-gold/15 bg-black rounded-2xl p-6 hover:border-gold/40 hover:bg-zinc-950 transition-all duration-300">
                <div className="h-14 w-14 rounded-full border border-gold/30 bg-zinc-900 flex items-center justify-center text-gold mx-auto mb-4 group-hover:scale-105 transition-transform duration-300">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="text-cream text-lg font-bold font-display">{title}</h3>
                <p className="text-beige/70 text-xs mt-2 leading-relaxed">{desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* WEDDING COLLECTION BANNER */}
      <section className="mx-auto w-full max-w-7xl px-5">
        <Reveal duration={850}>
          <div className="rounded-[2.5rem] bg-gradient-to-r from-black via-zinc-950 to-black border border-gold/20 p-6 md:p-12 flex flex-col md:flex-row items-center gap-8 relative overflow-hidden shadow-2xl">
            {/* SVG Floral Line-Art Overlay */}
            <svg className="absolute right-0 bottom-0 h-full w-64 text-gold/5 pointer-events-none hidden md:block" viewBox="0 0 100 100" fill="currentColor">
              <path d="M50 0 C60 20, 80 30, 100 30 C80 40, 70 60, 70 80 C50 60, 40 80, 20 80 C40 60, 50 40, 50 0 Z" />
            </svg>

            {/* Image */}
            <div className="w-48 h-48 md:w-60 md:h-60 rounded-2xl overflow-hidden shadow-2xl border border-gold/25 shrink-0 animate-float">
              <img src="https://images.unsplash.com/photo-1535254973040-607b474cb50d?w=400&fit=crop&q=80" alt="Wedding Cake Collection" className="h-full w-full object-cover" />
            </div>

            {/* Content */}
            <div className="flex flex-col gap-4 text-center md:text-left z-10">
              <h3 className="text-3xl md:text-4.5xl font-bold text-cream font-display">Wedding Collection</h3>
              <p className="text-beige/85 text-sm md:text-base max-w-xl leading-relaxed">
                Elegant cakes for your most special moments. Beautifully designed, perfectly crafted, and customized to reflect your unique wedding story.
              </p>
              <div className="mt-2">
                <Link to="/special-cakes" className="btn-gold py-2.5 px-6 text-sm font-semibold inline-flex items-center gap-2">
                  Explore Collection <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* WHAT OUR CUSTOMERS SAY (Testimonials Carousel) */}
      <section className="mx-auto w-full max-w-7xl px-5">
        <Reveal>
          <div className="flex items-center justify-between mb-10">
            <h2 className="text-2xl md:text-3.5xl font-bold text-cream font-display">
              What Our Customers Say
            </h2>
            <div className="flex gap-2">
              <button 
                onClick={prevTesti} 
                className="h-9 w-9 rounded-full border border-border/50 text-cream/70 hover:border-gold hover:text-gold flex items-center justify-center transition-colors"
                aria-label="Previous testimonial"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button 
                onClick={nextTesti} 
                className="h-9 w-9 rounded-full border border-border/50 text-cream/70 hover:border-gold hover:text-gold flex items-center justify-center transition-colors"
                aria-label="Next testimonial"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        </Reveal>

        {/* Carousel Container */}
        <div>
          {/* Desktop Testimonials grid (slides by shifting visible items) */}
          <div className="hidden md:grid grid-cols-3 gap-6 transition-all duration-300">
            {visibleTestimonials.map((item, i) => (
              <div key={item.name + i} className="rounded-2xl border border-gold/10 bg-black p-6 flex gap-4 shadow-lg hover:border-gold/25 transition-all duration-300 animate-fade-in">
                <div className="w-12 h-12 rounded-full overflow-hidden border border-gold/15 shrink-0">
                  <img src={item.avatar} alt={item.name} className="h-full w-full object-cover" />
                </div>
                <div className="flex flex-col gap-2">
                  <div className="flex gap-0.5 text-gold">
                    {[...Array(5)].map((_, idx) => (
                      <svg key={idx} className="h-3 w-3 fill-current" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                  <p className="text-cream text-sm italic font-sans leading-relaxed min-h-[60px]">
                    "{item.quote}"
                  </p>
                  <div className="mt-1">
                    <span className="text-xs font-bold text-cream">{item.name}</span>
                    <span className="text-[10px] text-gold font-bold uppercase tracking-wider block mt-0.5">
                      {item.highlight}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Mobile Testimonials (1 at a time) */}
          <div className="block md:hidden">
            <div className="rounded-2xl border border-gold/10 bg-black p-6 flex gap-4 shadow-lg animate-fade-in">
              <div className="w-12 h-12 rounded-full overflow-hidden border border-gold/15 shrink-0">
                <img src={testimonials[testiIndex].avatar} alt={testimonials[testiIndex].name} className="h-full w-full object-cover" />
              </div>
              <div className="flex flex-col gap-2">
                <div className="flex gap-0.5 text-gold">
                  {[...Array(5)].map((_, idx) => (
                    <svg key={idx} className="h-3 w-3 fill-current" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-cream text-sm italic font-sans leading-relaxed min-h-[60px]">
                  "{testimonials[testiIndex].quote}"
                </p>
                <div className="mt-1">
                  <span className="text-xs font-bold text-cream">{testimonials[testiIndex].name}</span>
                  <span className="text-[10px] text-gold font-bold uppercase tracking-wider block mt-0.5">
                    {testimonials[testiIndex].highlight}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER CTA BAR */}
      <section className="bg-black border-t border-gold/20 py-8">
        <div className="mx-auto w-full max-w-7xl px-5 grid grid-cols-1 md:grid-cols-3 gap-8 items-center text-center md:text-left">
          {/* Have a custom idea */}
          <div className="flex flex-col md:flex-row items-center gap-3 justify-center md:justify-start">
            <div className="h-10 w-10 rounded-full border border-gold/40 bg-black flex items-center justify-center text-gold shrink-0">
              <Sparkles className="h-5 w-5" />
            </div>
            <div>
              <h4 className="text-cream text-sm font-bold font-display uppercase tracking-wider">Have a custom idea?</h4>
              <p className="text-beige/65 text-xs mt-0.5">Let's bring your dream cake to life.</p>
            </div>
          </div>

          {/* Chat on WhatsApp */}
          <div className="flex justify-center">
            <a 
              href={WHATSAPP_URL} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="btn-gold py-2.5 px-6 text-sm font-semibold flex items-center gap-2 shadow-lg"
            >
              <WhatsAppIcon className="h-4 w-4" /> Chat on WhatsApp
            </a>
          </div>

          {/* Need Help */}
          <div className="flex flex-col md:flex-row items-center gap-3 justify-center md:justify-end">
            <div className="h-10 w-10 rounded-full border border-gold/40 bg-black flex items-center justify-center text-gold shrink-0">
              <Phone className="h-5 w-5" />
            </div>
            <div>
              <h4 className="text-cream text-sm font-bold font-display uppercase tracking-wider">Need Help?</h4>
              <p className="text-gold text-base font-bold mt-0.5">{PHONE}</p>
            </div>
          </div>
        </div>
      </section>
      </div>{/* end gap wrapper */}
    </>
  );
}
