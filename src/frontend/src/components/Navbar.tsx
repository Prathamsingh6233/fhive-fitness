import { Menu, X, Zap } from "lucide-react";
import { useEffect, useState } from "react";

const navLinks = [
  { label: "ABOUT", href: "#about" },
  { label: "FACILITIES", href: "#facilities" },
  { label: "PLANS", href: "#plans" },
  { label: "CLASSES", href: "#classes" },
  { label: "GALLERY", href: "#gallery" },
  { label: "CONTACT", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNav = (href: string) => {
    setMenuOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-gym-dark/95 backdrop-blur-md border-b border-lime/10 shadow-lg"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <button
            type="button"
            className="flex items-center gap-2 group"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            data-ocid="nav.link"
          >
            <div className="w-8 h-8 bg-lime rounded flex items-center justify-center glow-lime-sm">
              <Zap className="w-5 h-5 text-gym-dark" fill="currentColor" />
            </div>
            <div>
              <div className="font-bebas text-lime text-xl tracking-widest leading-none">
                FHIVE FITNESS
              </div>
              <div className="text-[10px] text-gym-muted tracking-[0.2em] uppercase leading-none">
                THE FITNESS HIVE
              </div>
            </div>
          </button>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <button
                type="button"
                key={link.label}
                onClick={() => handleNav(link.href)}
                className="text-xs font-semibold tracking-[0.15em] text-foreground/70 hover:text-lime transition-colors duration-200"
                data-ocid="nav.link"
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* CTA */}
          <div className="hidden lg:flex items-center">
            <button
              type="button"
              onClick={() => handleNav("#contact")}
              className="px-6 py-2.5 bg-lime text-gym-dark font-bold text-sm tracking-widest rounded-full hover:shadow-lime-md transition-all duration-200 hover:scale-105 active:scale-95"
              data-ocid="nav.primary_button"
            >
              JOIN US
            </button>
          </div>

          {/* Mobile menu button */}
          <button
            type="button"
            className="lg:hidden text-foreground p-2"
            onClick={() => setMenuOpen(!menuOpen)}
            data-ocid="nav.toggle"
            aria-label="Toggle menu"
          >
            {menuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="lg:hidden bg-gym-card/98 backdrop-blur-md border-t border-lime/10">
          <div className="px-4 py-4 flex flex-col gap-3">
            {navLinks.map((link) => (
              <button
                type="button"
                key={link.label}
                onClick={() => handleNav(link.href)}
                className="text-left py-2 text-sm font-semibold tracking-widest text-foreground/70 hover:text-lime transition-colors"
                data-ocid="nav.link"
              >
                {link.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => handleNav("#contact")}
              className="mt-2 w-full py-3 bg-lime text-gym-dark font-bold text-sm tracking-widest rounded-full"
              data-ocid="nav.primary_button"
            >
              JOIN US
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
