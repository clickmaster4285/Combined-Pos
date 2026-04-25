import { Anchor } from "lucide-react";

const Footer = () => (
  <footer className="relative py-12 bg-ocean-midnight border-t border-glass-border/10">
    <div className="container mx-auto px-6 md:px-16">
      <div className="flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          <Anchor className="h-6 w-6 text-aqua" />
          <span className="font-serif text-lg text-foreground">Marina Stores</span>
        </div>

        <div className="flex flex-wrap justify-center gap-6 text-sm text-muted-foreground">
          {["Collections", "Best Sellers", "Our Store", "Contact"].map((link) => (
            <button
              key={link}
              onClick={() =>
                document.getElementById(link.toLowerCase().replace(/\s/g, "-"))?.scrollIntoView({ behavior: "smooth" })
              }
              className="hover:text-aqua transition-colors"
            >
              {link}
            </button>
          ))}
        </div>

        <p className="text-muted-foreground/50 text-xs">
          © {new Date().getFullYear()} Marina Stores. All rights reserved.
        </p>
      </div>
    </div>
  </footer>
);

export default Footer;
