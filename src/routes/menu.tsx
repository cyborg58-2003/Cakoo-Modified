import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Reveal } from "@/components/Reveal";
import { ProductCard } from "@/components/ProductCard";
import {
  fullMenuCategories,
  getCategoryProducts,
  jarCakeImage,
  jarFlavors,
  jarSizes,
} from "@/lib/menu-data";

export const Route = createFileRoute("/menu")({
  head: () => ({
    meta: [
      { title: "Full Menu — Cakoo" },
      { name: "description", content: "Explore the full Cakoo menu: cakes, donuts, brownies, macarons and more." },
      { property: "og:title", content: "Full Menu — Cakoo" },
      { property: "og:description", content: "Every slice, a story. Explore our handcrafted cakes and desserts." },
    ],
  }),
  component: MenuPage,
});

function MenuPage() {
  const [tab, setTab] = useState<string>("Cakes World");
  const products = tab === "Dream Cakes" ? [] : getCategoryProducts(tab);

  return (
    <div>
      <section className="mx-auto max-w-7xl px-5 pt-14 pb-8 text-center">
        <Reveal>
          <span className="text-xs font-semibold tracking-[0.25em] text-gold uppercase">Our Full Menu</span>
        </Reveal>
        <Reveal delay={120}>
          <h1 className="mt-4 text-5xl md:text-6xl font-bold text-cream">Every Slice, A Story</h1>
        </Reveal>
        <Reveal delay={240}>
          <p className="mt-4 text-beige max-w-xl mx-auto">
            Explore our full range of handcrafted cakes and desserts.
          </p>
        </Reveal>
      </section>

      <div className="sticky top-16 z-40 backdrop-blur-xl bg-background/70 border-y border-border/40">
        <div className="mx-auto max-w-7xl px-5 py-3 overflow-x-auto no-scrollbar">
          <div className="flex gap-2 w-max mx-auto">
            {fullMenuCategories.map((c) => (
              <button
                key={c}
                onClick={() => setTab(c)}
                className={`shrink-0 px-4 py-2 rounded-full text-sm font-semibold transition-all duration-300 ${
                  tab === c
                    ? "bg-gold text-black"
                    : "border border-cream/30 text-cream/80 hover:border-cream/60"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
      </div>

      <section className="mx-auto max-w-7xl px-5 py-12">
        {tab === "Dream Cakes" ? (
          <div key={tab} className="animate-fade-in max-w-4xl mx-auto rounded-3xl border border-border/60 bg-card overflow-hidden">
            <div className="grid md:grid-cols-2">
              <img src={jarCakeImage} alt="Dream jar cakes" className="h-full w-full object-cover aspect-square md:aspect-auto" />
              <div className="p-8 md:p-10">
                <span className="text-xs font-semibold tracking-[0.25em] text-gold uppercase">Signature</span>
                <h2 className="mt-2 text-3xl font-bold text-cream">Dream Jar Cakes</h2>
                <p className="mt-3 text-beige/80">Layered delights in three loveable sizes.</p>

                <div className="mt-6 flex gap-4">
                  {jarSizes.map((s) => (
                    <div key={s.label} className="text-center">
                      <div className="grid place-items-center h-16 w-16 rounded-full bg-gold text-black font-bold text-xl mx-auto shadow-[0_10px_30px_-10px] shadow-gold/60">
                        {s.label}
                      </div>
                      <div className="mt-2 text-sm text-cream font-semibold">{s.price}</div>
                    </div>
                  ))}
                </div>

                <div className="mt-8">
                  <div className="text-xs text-beige/70 uppercase tracking-wider">Flavors</div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {jarFlavors.map((f) => (
                      <span key={f} className="rounded-full border border-gold/50 px-3 py-1 text-sm text-gold">
                        {f}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div key={tab} className="animate-fade-in grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {products.map((p, i) => (
              <Reveal key={p.name} delay={(i % 8) * 60}>
                <ProductCard product={p} />
              </Reveal>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
