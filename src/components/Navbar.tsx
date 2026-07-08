import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, X, ShoppingBag } from "lucide-react";
import { Logo } from "./Logo";
import { WHATSAPP_URL } from "@/lib/whatsapp";
import { useCart } from "@/lib/cart-context";

const links = [
  { to: "/", label: "Home" },
  { to: "/menu", label: "Menu" },
  { to: "/special-cakes", label: "Special Cakes" },
  { to: "/about", label: "About Us" },
  { to: "/contact", label: "Contact" },
] as const;

function WhatsAppIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M20.52 3.48A11.94 11.94 0 0 0 12.05 0C5.5 0 .2 5.3.2 11.85c0 2.09.55 4.13 1.6 5.93L0 24l6.4-1.68a11.86 11.86 0 0 0 5.65 1.44h.01c6.55 0 11.85-5.3 11.85-11.85 0-3.17-1.24-6.15-3.39-8.43ZM12.06 21.6h-.01a9.72 9.72 0 0 1-4.96-1.36l-.36-.21-3.8 1 1.02-3.7-.24-.38a9.75 9.75 0 0 1-1.5-5.2c0-5.4 4.4-9.8 9.85-9.8 2.63 0 5.1 1.03 6.96 2.9a9.77 9.77 0 0 1 2.88 6.9c0 5.4-4.4 9.85-9.84 9.85Zm5.4-7.34c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15s-.77.97-.94 1.17c-.17.2-.35.22-.65.07-.3-.15-1.25-.46-2.38-1.47-.88-.78-1.47-1.75-1.65-2.05-.17-.3-.02-.46.13-.6.14-.14.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.5-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.7.63.71.23 1.36.2 1.87.12.57-.08 1.76-.72 2-1.42.25-.7.25-1.29.17-1.42-.07-.13-.27-.2-.57-.35Z"/>
    </svg>
  );
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const { cartCount, setIsCartOpen } = useCart();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => { setOpen(false); }, [pathname]);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled ? "backdrop-blur-xl bg-black/85 shadow-[0_4px_30px_rgba(0,0,0,0.5)] border-b border-gold/5" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
        <Link to="/" className="transition-transform duration-300 hover:scale-105"><Logo textSize="text-3xl" iconSize="h-9 w-9" /></Link>

        <nav className="hidden md:flex items-center gap-8">
          {links.map((l) => {
            const active = pathname === l.to;
            return (
              <Link
                key={l.to}
                to={l.to}
                className={`text-sm font-medium transition-colors duration-300 relative ${
                  active ? "text-gold" : "text-cream/80 hover:text-cream"
                }`}
              >
                {l.label}
                {active && <span className="absolute -bottom-1 left-0 right-0 h-0.5 rounded bg-gold" />}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5">
          {/* Cart Icon Button */}
          <button
            onClick={() => setIsCartOpen(true)}
            className="relative p-2 text-cream hover:text-gold hover:bg-zinc-900 rounded-full transition-all duration-300 mr-0.5 cursor-pointer"
            aria-label="Open cart"
          >
            <ShoppingBag className="h-5.5 w-5.5" />
            {cartCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 bg-gold text-black text-[9px] font-black h-4.5 w-4.5 rounded-full flex items-center justify-center border border-black animate-pulse-gold">
                {cartCount}
              </span>
            )}
          </button>

          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-gold py-1.5 px-3.5 text-xs sm:text-sm md:inline-flex flex"
          >
            <WhatsAppIcon className="h-3.5 w-3.5" /> Order <span className="hidden xs:inline">on WhatsApp</span>
          </a>
          <button
            className="md:hidden text-cream p-2 hover:bg-white/5 rounded-full transition-colors cursor-pointer"
            aria-label="Toggle menu"
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="absolute top-full left-0 right-0 md:hidden animate-fade-up border-b border-gold/15 bg-black/95 backdrop-blur-xl shadow-2xl">
          <div className="flex flex-col px-5 py-4 gap-3">
            {links.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                className={`py-2 text-base font-medium ${pathname === l.to ? "text-gold" : "text-cream/90"}`}
              >
                {l.label}
              </Link>
            ))}
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="btn-gold mt-2 w-full">
              <WhatsAppIcon /> Order on WhatsApp
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
