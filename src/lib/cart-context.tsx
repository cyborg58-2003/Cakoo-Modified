import { createContext, useContext, useState, useEffect, type ReactNode } from "react";

export interface CartItem {
  name: string;
  price: string; // e.g. "Rs. 2,450"
  image: string;
  quantity: number;
}

interface CartContextType {
  items: CartItem[];
  addToCart: (product: { name: string; price: string; image: string }) => void;
  removeFromCart: (name: string) => void;
  updateQuantity: (name: string, quantity: number) => void;
  clearCart: () => void;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  cartCount: number;
  cartTotal: string;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function parsePrice(priceStr: string): number {
  const clean = priceStr.replace(/[^0-9]/g, "");
  return parseInt(clean, 10) || 0;
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Load cart from localStorage on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem("cakoo_cart");
      if (saved) {
        setItems(JSON.parse(saved));
      }
    } catch (e) {
      console.error("Failed to load cart from localStorage", e);
    }
    setIsLoaded(true);
  }, []);

  // Save cart to localStorage on change
  useEffect(() => {
    if (!isLoaded) return;
    try {
      localStorage.setItem("cakoo_cart", JSON.stringify(items));
    } catch (e) {
      console.error("Failed to save cart to localStorage", e);
    }
  }, [items, isLoaded]);

  // Trigger custom toast notification helper
  const triggerToast = (message: string) => {
    setToastMessage(null); // Reset current
    setTimeout(() => {
      setToastMessage(message);
    }, 50);
  };

  // Clear toast on timeout
  useEffect(() => {
    if (!toastMessage) return;
    const timer = setTimeout(() => setToastMessage(null), 3000);
    return () => clearTimeout(timer);
  }, [toastMessage]);

  const addToCart = (product: { name: string; price: string; image: string }) => {
    setItems((prev) => {
      const existing = prev.find((item) => item.name === product.name);
      if (existing) {
        triggerToast(`Increased quantity of ${product.name} in cart`);
        return prev.map((item) =>
          item.name === product.name
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      triggerToast(`${product.name} added to cart!`);
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (name: string) => {
    setItems((prev) => {
      const item = prev.find((i) => i.name === name);
      if (item) {
        triggerToast(`Removed ${name} from cart`);
      }
      return prev.filter((i) => i.name !== name);
    });
  };

  const updateQuantity = (name: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(name);
      return;
    }
    setItems((prev) =>
      prev.map((item) => (item.name === name ? { ...item, quantity } : item))
    );
  };

  const clearCart = () => {
    setItems([]);
  };

  const cartCount = items.reduce((acc, item) => acc + item.quantity, 0);

  const totalNum = items.reduce(
    (acc, item) => acc + parsePrice(item.price) * item.quantity,
    0
  );
  const cartTotal = `Rs. ${totalNum.toLocaleString()}`;

  return (
    <CartContext.Provider
      value={{
        items,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        isCartOpen,
        setIsCartOpen,
        cartCount,
        cartTotal,
      }}
    >
      {children}
      
      {/* Custom Toast Notification */}
      {toastMessage && (
        <div className="fixed top-20 right-6 z-[9999] animate-fade-up bg-black border border-gold/40 px-5 py-3.5 rounded-2xl shadow-[0_12px_40px_rgba(0,0,0,0.85)] flex items-center gap-3 max-w-[90vw] sm:max-w-sm animate-fade-in">
          <div className="h-2 w-2 rounded-full bg-gold animate-ping shrink-0" />
          <p className="text-cream text-xs sm:text-sm font-bold tracking-wide font-sans leading-tight">
            {toastMessage}
          </p>
        </div>
      )}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}
