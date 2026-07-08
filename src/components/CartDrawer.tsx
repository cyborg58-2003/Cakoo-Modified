import { X, Trash2, Plus, Minus, ShoppingBag, MessageSquare } from "lucide-react";
import { useCart } from "@/lib/cart-context";
import { useState, useEffect } from "react";

export function CartDrawer() {
  const {
    items,
    isCartOpen,
    setIsCartOpen,
    updateQuantity,
    removeFromCart,
    cartTotal,
    cartCount,
  } = useCart();

  const [notes, setNotes] = useState("");
  const [animateIn, setAnimateIn] = useState(false);

  useEffect(() => {
    if (isCartOpen) {
      // Small timeout to trigger transition
      const timer = setTimeout(() => setAnimateIn(true), 10);
      return () => clearTimeout(timer);
    } else {
      setAnimateIn(false);
    }
  }, [isCartOpen]);

  if (!isCartOpen) return null;

  const handleCheckout = () => {
    if (items.length === 0) return;

    // Compile WhatsApp order text
    let text = "🍰 *New Order from Cakoo Bakery* 🍰\n";
    text += "=============================\n\n";

    items.forEach((item) => {
      text += `• *${item.name}*\n`;
      text += `  Qty: ${item.quantity} × ${item.price}\n\n`;
    });

    text += "=============================\n";
    text += `*Total Amount:* ${cartTotal}\n\n`;

    if (notes.trim()) {
      text += `*Special Note:* ${notes.trim()}\n\n`;
    }

    text += "Baked fresh, just for you! ✨";

    const encodedText = encodeURIComponent(text);
    const whatsappUrl = `https://wa.me/923295115550?text=${encodedText}`;

    // Open WhatsApp
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <div
        className={`absolute inset-0 bg-black/70 backdrop-blur-sm transition-opacity duration-300 ${
          animateIn ? "opacity-100" : "opacity-0"
        }`}
        onClick={() => setIsCartOpen(false)}
      />

      {/* Drawer */}
      <div
        className={`relative w-full max-w-md h-full bg-black border-l border-gold/10 shadow-[0_0_50px_rgba(0,0,0,0.8)] flex flex-col z-10 transform transition-transform duration-300 ease-out ${
          animateIn ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Header */}
        <div className="p-6 border-b border-gold/10 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="relative">
              <ShoppingBag className="h-6.5 w-6.5 text-gold" />
              {cartCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-gold text-black text-[10px] font-black h-4.5 w-4.5 rounded-full flex items-center justify-center animate-pulse-gold">
                  {cartCount}
                </span>
              )}
            </div>
            <h2 className="font-display text-2xl font-bold text-cream">Your Cart</h2>
          </div>
          <button
            onClick={() => setIsCartOpen(false)}
            className="p-1.5 text-beige hover:text-gold rounded-full hover:bg-zinc-900 transition-colors"
            aria-label="Close cart"
          >
            <X className="h-5.5 w-5.5" />
          </button>
        </div>

        {/* Scrollable list */}
        <div className="flex-1 overflow-y-auto p-6 space-y-5 no-scrollbar">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <div className="h-16 w-16 rounded-full border border-gold/15 flex items-center justify-center text-gold/40 mb-4">
                <ShoppingBag className="h-8 w-8" />
              </div>
              <p className="text-cream font-bold font-display text-lg">Your cart is empty</p>
              <p className="text-beige/60 text-xs mt-1 max-w-[24ch] mx-auto">
                Explore our selection of premium cakes and desserts to add items.
              </p>
              <button
                onClick={() => setIsCartOpen(false)}
                className="btn-gold py-2 px-5 text-sm mt-6"
              >
                Start Shopping
              </button>
            </div>
          ) : (
            items.map((item) => (
              <div
                key={item.name}
                className="flex items-center gap-4 p-3.5 rounded-2xl bg-zinc-950/80 border border-gold/10 shadow-sm animate-fade-in"
              >
                {/* Product image */}
                <div className="h-16 w-16 rounded-xl overflow-hidden border border-gold/10 shrink-0">
                  <img src={item.image} alt={item.name} className="h-full w-full object-cover" />
                </div>

                {/* Details */}
                <div className="flex-1 min-w-0">
                  <h4 className="text-cream text-sm font-bold font-display truncate leading-tight">
                    {item.name}
                  </h4>
                  <div className="text-gold font-bold text-sm mt-1">{item.price}</div>

                  {/* Quantity Controls */}
                  <div className="flex items-center gap-2.5 mt-2">
                    <button
                      onClick={() => updateQuantity(item.name, item.quantity - 1)}
                      className="h-6 w-6 rounded-full border border-gold/20 flex items-center justify-center text-beige hover:border-gold hover:text-gold transition-colors"
                      aria-label="Decrease quantity"
                    >
                      <Minus className="h-3 w-3" />
                    </button>
                    <span className="text-sm font-semibold text-cream min-w-[12px] text-center">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => updateQuantity(item.name, item.quantity + 1)}
                      className="h-6 w-6 rounded-full border border-gold/20 flex items-center justify-center text-beige hover:border-gold hover:text-gold transition-colors"
                      aria-label="Increase quantity"
                    >
                      <Plus className="h-3 w-3" />
                    </button>
                  </div>
                </div>

                {/* Delete button */}
                <button
                  onClick={() => removeFromCart(item.name)}
                  className="p-2 text-beige/40 hover:text-red-400 hover:bg-red-500/10 rounded-full transition-all duration-300"
                  aria-label={`Remove ${item.name} from cart`}
                >
                  <Trash2 className="h-4.5 w-4.5" />
                </button>
              </div>
            ))
          )}
        </div>

        {/* Footer / Checkout */}
        {items.length > 0 && (
          <div className="p-6 border-t border-gold/10 bg-zinc-950/80 space-y-4">
            {/* Custom Notes */}
            <div className="space-y-1.5">
              <label className="text-[11px] font-bold text-gold uppercase tracking-wider flex items-center gap-1.5">
                <MessageSquare className="h-3.5 w-3.5" /> Special Instructions
              </label>
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="E.g., Write 'Happy Birthday' on cake, delivery date..."
                rows={2}
                className="w-full text-xs rounded-xl bg-black border border-gold/15 p-3 text-cream outline-none focus:ring-1 focus:ring-gold focus:border-gold resize-none placeholder:text-beige/30 transition-all duration-300"
              />
            </div>

            {/* Subtotal */}
            <div className="flex items-center justify-between border-t border-gold/10 pt-3">
              <span className="text-sm text-beige">Subtotal</span>
              <span className="text-xl font-bold text-cream font-display">{cartTotal}</span>
            </div>

            {/* Order Button */}
            <button
              onClick={handleCheckout}
              className="btn-gold w-full py-3.5 text-base tracking-wide flex items-center justify-center gap-2 shadow-[0_12px_32px_rgba(255,191,0,0.25)] hover:shadow-[0_16px_40px_rgba(255,191,0,0.35)]"
            >
              Order via WhatsApp
            </button>
            <p className="text-[10px] text-beige/40 text-center">
              Your cart will be compiled into a custom WhatsApp order text.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
