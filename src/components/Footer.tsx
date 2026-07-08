import { Phone, MapPin, Instagram, Facebook } from "lucide-react";
import { Logo } from "./Logo";
import { PHONE, PHONE_TEL, ADDRESS, MAP_URL } from "@/lib/whatsapp";

function TikTok({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M19.6 6.3a5.3 5.3 0 0 1-3.2-1.1 5.3 5.3 0 0 1-2-3.7h-3.3v13.4a2.9 2.9 0 1 1-2.9-2.9c.3 0 .6.05.9.14V8.7a6.4 6.4 0 0 0-.9-.06 6.2 6.2 0 1 0 6.2 6.2V9.05a8.6 8.6 0 0 0 5.2 1.74V7.5c-.02 0-.02 0 0 0Z"/>
    </svg>
  );
}

export function Footer() {
  return (
    <footer className="mt-24 border-t border-gold/10 bg-black/65 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-5 py-14 text-center">
        <div className="flex justify-center"><Logo /></div>
        <p className="mt-3 text-gold italic" style={{ fontFamily: "'Dancing Script', cursive", fontSize: "1.4rem" }}>
          Baked with love, just for you.
        </p>

        <div className="mt-8 flex flex-col md:flex-row items-center justify-center gap-6 text-beige text-sm">
          <a href={`tel:${PHONE_TEL}`} className="inline-flex items-center gap-2 hover:text-gold transition">
            <Phone className="h-4 w-4 text-gold" /> {PHONE}
          </a>
          <a href={MAP_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 max-w-md hover:text-gold transition">
            <MapPin className="h-4 w-4 text-gold shrink-0" /> {ADDRESS}
          </a>
        </div>

        <div className="mt-8 flex justify-center gap-4">
          {[Instagram, Facebook, TikTok].map((Icon, i) => (
            <a
              key={i}
              href="#"
              className="grid place-items-center h-10 w-10 rounded-full border border-gold/60 text-gold transition-all duration-300 hover:scale-110 hover:bg-gold/10 hover:rotate-6"
              aria-label="social"
            >
              <Icon className="h-4 w-4" />
            </a>
          ))}
        </div>

        <p className="mt-10 text-xs text-beige/60">© 2025 Cakoo. All Rights Reserved.</p>
      </div>
    </footer>
  );
}
