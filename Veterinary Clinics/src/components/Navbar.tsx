import { useState, useEffect } from "react";
import { Menu, X, PawPrint, Plus } from "lucide-react";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Features", href: "#features" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "Dashboard", href: "#dashboard" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-cocoa shadow-lg py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        <a href="#home" className="flex items-center gap-2 group">
          <div className={`relative flex items-center justify-center w-10 h-10 rounded-xl ${scrolled ? "bg-gold/20" : "bg-cocoa/10"} transition-colors`}>
            <PawPrint className={`w-5 h-5 ${scrolled ? "text-cocoa-foreground" : "text-cocoa"}`} />
            <Plus className={`w-3 h-3 absolute -top-0.5 -right-0.5 ${scrolled ? "text-gold" : "text-gold"}`} />
          </div>
          <span className={`font-heading text-xl font-bold ${scrolled ? "text-cocoa-foreground" : "text-cocoa"}`}>
            Clickmasters
          </span>
        </a>

        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className={`text-sm font-medium transition-colors ${
                scrolled ? "text-cocoa-foreground/70 hover:text-gold" : "text-foreground/70 hover:text-cocoa"
              }`}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            className="gradient-gold text-gold-foreground px-5 py-2.5 rounded-2xl text-sm font-semibold shadow-glow-gold hover:scale-105 transition-transform"
          >
            Get Demo
          </a>
        </div>

        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className={`lg:hidden p-2 rounded-xl ${scrolled ? "text-cocoa-foreground" : "text-foreground"}`}
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="lg:hidden bg-cocoa/95 backdrop-blur-xl border-t border-gold/10 mt-2">
          <div className="px-4 py-6 space-y-4">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="block text-cocoa-foreground/80 hover:text-gold font-medium"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="block gradient-gold text-gold-foreground px-5 py-2.5 rounded-2xl text-sm font-semibold text-center"
            >
              Get Demo
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
