import { SiFacebook, SiInstagram, SiPinterest } from "react-icons/si";

export default function Footer() {
  const year = new Date().getFullYear();
  const hostname =
    typeof window !== "undefined"
      ? encodeURIComponent(window.location.hostname)
      : "";

  return (
    <footer className="bg-white border-t border-border py-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center md:items-start justify-between gap-10">
          {/* Brand */}
          <div className="flex flex-col items-center md:items-start">
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              role="img"
              aria-label="Honeycrest Farm bee mark"
              className="mb-2 text-gold"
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
            </svg>
            <span className="font-serif font-bold tracking-[0.15em] text-sm text-foreground">
              HONEYCREST FARM
            </span>
            <span className="font-sans text-[9px] tracking-[0.18em] uppercase text-muted-foreground mt-0.5">
              Organic Raw Honey
            </span>
            <p className="font-sans text-xs text-muted-foreground mt-2 text-center md:text-left max-w-[200px]">
              Pure organic honey from India's forests, wild-harvested with
              ancient wisdom.
            </p>
          </div>

          {/* Links */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-16 gap-y-3 text-center md:text-left">
            {[
              { label: "Shop Honey", href: "#products" },
              { label: "Our Heritage", href: "#story" },
              { label: "Harvest Process", href: "/" },
              { label: "Journal", href: "/" },
              { label: "Wholesale", href: "/" },
              { label: "Contact Us", href: "/" },
            ].map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-xs font-sans text-muted-foreground hover:text-gold transition-colors tracking-wide"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Social + copyright */}
          <div className="flex flex-col items-center md:items-end gap-4">
            <div className="flex gap-4">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow us on Instagram"
                className="text-muted-foreground hover:text-gold transition-colors"
              >
                <SiInstagram size={16} />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow us on Facebook"
                className="text-muted-foreground hover:text-gold transition-colors"
              >
                <SiFacebook size={16} />
              </a>
              <a
                href="https://pinterest.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow us on Pinterest"
                className="text-muted-foreground hover:text-gold transition-colors"
              >
                <SiPinterest size={16} />
              </a>
            </div>
            <p className="text-xs font-sans text-muted-foreground text-center md:text-right">
              &copy; {year} Honeycrest Farm Organic Raw Honey. All rights
              reserved.
            </p>
            <p className="text-xs font-sans text-muted-foreground">
              Built with &hearts; using{" "}
              <a
                href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${hostname}`}
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-gold transition-colors"
              >
                caffeine.ai
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
