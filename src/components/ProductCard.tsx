import { Plus } from "lucide-react";
import { useCart } from "@/lib/cart-context";

export interface Product {
  name: string;
  price: string;
  image: string;
  badge?: string;
  description?: string;
  rating?: string;
}

export function ProductCard({ product }: { product: Product }) {
  const { addToCart } = useCart();
  
  // Determine rating based on product name to match reference image values exactly
  const rating = product.rating || (
    product.name.includes("Ferrero") || product.name.includes("Lotus")
      ? "4.8"
      : "4.9"
  );

  return (
    <div className="card-hover group relative overflow-hidden rounded-2xl border border-gold/15 bg-black/60 flex flex-col h-full">
      <div className="aspect-square overflow-hidden relative">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        {product.badge && (
          <span className="absolute top-3 left-3 rounded-full bg-gold px-3 py-1 text-[10px] font-bold text-black uppercase tracking-wider">
            {product.badge}
          </span>
        )}
      </div>
      <div className="p-4 flex flex-1 items-end justify-between gap-2">
        <div className="flex flex-col gap-1 w-full">
          <h3 className="text-cream text-base sm:text-lg font-bold font-display leading-tight group-hover:text-gold transition-colors duration-300">
            {product.name}
          </h3>
          <div className="flex items-center gap-1 text-[11px] text-beige/70 mt-0.5">
            <svg className="h-3.5 w-3.5 fill-gold text-gold" viewBox="0 0 20 20">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
            <span className="font-semibold text-cream/90">{rating}</span>
          </div>
          <span className="text-gold font-bold text-base mt-0.5">
            {product.price}
          </span>
        </div>
        
        <button
          onClick={() => addToCart({ name: product.name, price: product.price, image: product.image })}
          className="flex h-9 w-9 items-center justify-center rounded-full border border-gold/30 text-gold hover:bg-gold hover:text-black transition-all duration-300 shadow-[0_4px_12px_rgba(255,191,0,0.1)] hover:shadow-gold/30 shrink-0 cursor-pointer"
          aria-label={`Add ${product.name} to cart`}
        >
          <Plus className="h-4 w-4" strokeWidth={2.5} />
        </button>
      </div>
    </div>
  );
}
