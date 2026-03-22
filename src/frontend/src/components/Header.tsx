import { Menu, ShoppingCart, X } from "lucide-react";
import { useEffect, useState } from "react";

const NAV_LEFT = ["SHOP HONEY", "OUR STORY", "HARVEST PROCESS"];
const NAV_RIGHT = ["JOURNAL", "ACCOUNT"];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-white/95 backdrop-blur-sm shadow-xs border-b border-border"
          : "bg-transparent"
      }`}
    >
      {/* Utility strip */}
      <div
        className={`py-2 text-center text-xs tracking-widest font-sans transition-all duration-500 ${
          scrolled ? "hidden" : "bg-white/90 text-foreground"
        }`}
      >
        Honeycrest Farm&nbsp;&nbsp;|&nbsp;&nbsp;Pure Organic Raw Honey from the
        Heart of India
      </div>

      {/* Main nav */}
      <nav className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Left nav */}
        <div className="hidden md:flex items-center gap-8">
          {NAV_LEFT.map((item) => (
            <a
              key={item}
              href="/"
              data-ocid={`nav.${item.toLowerCase().replace(/\s+/g, "_")}.link`}
              className={`text-xs font-sans font-medium tracking-widest transition-colors duration-200 ${
                scrolled
                  ? "text-foreground hover:text-gold"
                  : "text-white hover:text-gold-light"
              }`}
            >
              {item}
            </a>
          ))}
        </div>

        {/* Center brand */}
        <div className="flex flex-col items-center">
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            role="img"
            aria-label="Honeycrest Farm bee mark"
            className={`mb-1 ${scrolled ? "text-gold" : "text-gold-light"}`}
          >
            <title>Bee mark</title>
            <ellipse
              cx="12"
              cy="13"
              rx="6"
              ry="8"
              stroke="currentColor"
              strokeWidth="1.5"
              fill="currentColor"
              fillOpacity="0.15"
            />
            <path
              d="M8 8 Q12 2 16 8"
              stroke="currentColor"
              strokeWidth="1.5"
              fill="none"
            />
            <line
              x1="6"
              y1="11"
              x2="2"
              y2="9"
              stroke="currentColor"
              strokeWidth="1.2"
            />
            <line
              x1="18"
              y1="11"
              x2="22"
              y2="9"
              stroke="currentColor"
              strokeWidth="1.2"
            />
            <line
              x1="9"
              y1="10"
              x2="15"
              y2="10"
              stroke="currentColor"
              strokeWidth="1"
            />
            <line
              x1="8"
              y1="13"
              x2="16"
              y2="13"
              stroke="currentColor"
              strokeWidth="1"
            />
            <line
              x1="9"
              y1="16"
              x2="15"
              y2="16"
              stroke="currentColor"
              strokeWidth="1"
            />
          </svg>
          <span
            className={`font-serif font-bold tracking-[0.15em] text-sm leading-none ${
              scrolled ? "text-foreground" : "text-white"
            }`}
          >
            HONEYCREST FARM
          </span>
          <span
            className={`font-sans text-[9px] tracking-[0.2em] uppercase mt-0.5 ${
              scrolled ? "text-muted-foreground" : "text-white/70"
            }`}
          >
            Organic Raw Honey
          </span>
        </div>

        {/* Right nav */}
        <div className="hidden md:flex items-center gap-8">
          {NAV_RIGHT.map((item) => (
            <a
              key={item}
              href="/"
              data-ocid={`nav.${item.toLowerCase()}.link`}
              className={`text-xs font-sans font-medium tracking-widest transition-colors duration-200 ${
                scrolled
                  ? "text-foreground hover:text-gold"
                  : "text-white hover:text-gold-light"
              }`}
            >
              {item}
            </a>
          ))}
          <a
            href="/"
            data-ocid="nav.cart.link"
            className={`flex items-center gap-1.5 text-xs font-sans font-medium tracking-widest transition-colors duration-200 ${
              scrolled
                ? "text-foreground hover:text-gold"
                : "text-white hover:text-gold-light"
            }`}
          >
            <ShoppingCart size={14} />
            CART (0)
          </a>
        </div>

        {/* Mobile menu toggle */}
        <button
          type="button"
          className={`md:hidden transition-colors ${scrolled ? "text-foreground" : "text-white"}`}
          onClick={() => setMobileOpen(!mobileOpen)}
          data-ocid="nav.mobile_menu.toggle"
          aria-label="Toggle mobile menu"
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden bg-white border-t border-border px-6 py-6 flex flex-col gap-5">
          {[...NAV_LEFT, ...NAV_RIGHT].map((item) => (
            <a
              key={item}
              href="/"
              className="text-xs font-sans font-medium tracking-widest text-foreground hover:text-gold transition-colors"
              onClick={() => setMobileOpen(false)}
            >
              {item}
            </a>
          ))}
          <a
            href="/"
            className="flex items-center gap-2 text-xs font-sans font-medium tracking-widest text-foreground hover:text-gold transition-colors"
          >
            <ShoppingCart size={14} /> CART (0)
          </a>
        </div>
      )}
    </header>
  );
}
