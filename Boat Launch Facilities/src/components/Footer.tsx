import { Anchor } from "lucide-react";

const Footer = () => {
  return (
    <footer className="relative overflow-hidden" style={{
      background: "linear-gradient(180deg, hsl(210,80%,4%) 0%, hsl(210,85%,3%) 100%)"
    }}>
      <div className="max-w-7xl mx-auto px-6 py-16 md:px-12">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Anchor className="w-6 h-6 text-primary" />
              <span className="font-heading text-xl font-semibold text-foreground">ClickMasters</span>
            </div>
            <p className="text-muted-foreground text-sm font-body leading-relaxed">
              Crafting extraordinary maritime experiences for those who seek the extraordinary.
            </p>
          </div>
          <div>
            <h4 className="font-heading text-lg font-medium text-foreground mb-4">Quick Links</h4>
            <div className="space-y-2">
              {["About", "Experiences", "Destinations", "Fleet", "Contact"].map((link) => (
                <a key={link} href={`#${link.toLowerCase()}`} className="block text-sm text-muted-foreground hover:text-primary transition-colors font-body">
                  {link}
                </a>
              ))}
            </div>
          </div>
          <div>
            <h4 className="font-heading text-lg font-medium text-foreground mb-4">Get in Touch</h4>
            <p className="text-sm text-muted-foreground font-body mb-1">sales@clickmasters.pk</p>
            <p className="text-sm text-muted-foreground font-body mb-1">0332-5394285</p>
            <p className="text-sm text-muted-foreground font-body">0333-1116842</p>
          </div>
        </div>

        <div className="border-t border-border pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-muted-foreground font-body">
            © {new Date().getFullYear()} ClickMasters. All rights reserved.
          </p>
          <p className="text-xs text-muted-foreground font-body">
            Designed with passion for the sea
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
