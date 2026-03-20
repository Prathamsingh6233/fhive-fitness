import { Facebook, Instagram, MapPin, Youtube, Zap } from "lucide-react";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Facilities", href: "#facilities" },
  { label: "Plans", href: "#plans" },
  { label: "Classes", href: "#classes" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
];

const socialLinks = [
  { icon: Instagram, label: "Instagram", href: "https://instagram.com" },
  { icon: Facebook, label: "Facebook", href: "https://facebook.com" },
  { icon: Youtube, label: "YouTube", href: "https://youtube.com" },
];

export default function Footer() {
  const year = new Date().getFullYear();
  const hostname = encodeURIComponent(window.location.hostname);

  return (
    <footer className="bg-gym-dark border-t border-gym-border pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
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
            </div>
            <p className="text-gym-muted text-sm leading-relaxed mb-6">
              Nagpur's premier fitness destination. Where champions are made,
              one rep at a time.
            </p>
            <div className="flex gap-3">
              {socialLinks.map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-9 h-9 bg-gym-card border border-gym-border rounded-lg flex items-center justify-center text-gym-muted hover:text-lime hover:border-lime/40 transition-colors"
                  data-ocid="footer.link"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bebas text-lg tracking-widest text-foreground uppercase mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-gym-muted hover:text-lime transition-colors"
                    data-ocid="footer.link"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Address */}
          <div>
            <h4 className="font-bebas text-lg tracking-widest text-foreground uppercase mb-4">
              Visit Us
            </h4>
            <div className="flex gap-3 mb-4">
              <MapPin className="w-4 h-4 text-lime flex-shrink-0 mt-0.5" />
              <address className="not-italic text-sm text-gym-muted leading-relaxed">
                Plot no.04, 2nd floor,
                <br />
                Shree Radhe Govind,
                <br />
                Mankapur Ring Rd, Ward Number 3,
                <br />
                Trimurti Nagar, Nagpur,
                <br />
                Maharashtra 440022
              </address>
            </div>
            <div className="inline-block px-3 py-1.5 rounded-lg bg-lime/5 border border-lime/20">
              <span className="text-xs text-lime font-semibold">
                Open 5 AM – 11 PM Daily
              </span>
            </div>
          </div>
        </div>

        <div className="border-t border-gym-border pt-6 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-xs text-gym-muted">
            © {year} Fhive Fitness — The Fitness Hive. All rights reserved.
          </p>
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${hostname}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-gym-muted hover:text-lime transition-colors"
          >
            Built with ❤️ using caffeine.ai
          </a>
        </div>
      </div>
    </footer>
  );
}
