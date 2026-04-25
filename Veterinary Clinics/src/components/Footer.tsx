import { PawPrint, Plus } from "lucide-react";

const footerLinks = {
  Company: [
    { label: "Customer Support", href: "#contact" },
    { label: "Jobs", href: "#" },
    { label: "FAQs", href: "#" },
    { label: "Contact", href: "#contact" },
  ],
  Legal: [
    { label: "Terms of Service", href: "#" },
    { label: "Privacy Policy", href: "#" },
  ],
};

export default function Footer() {
  return (
    <footer className="gradient-footer text-cocoa-foreground pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-12 pb-12 border-b border-cocoa-foreground/10">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gold/15">
                <PawPrint className="w-5 h-5 text-cocoa-foreground" />
                <Plus className="w-3 h-3 absolute -top-0.5 -right-0.5 text-gold" />
              </div>
              <span className="font-heading text-xl font-bold">Clickmasters</span>
            </div>
            <p className="text-sm text-cocoa-foreground/50 leading-relaxed">
              Smarter veterinary clinic management powered by AI and modern technology.
            </p>
          </div>

          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h3 className="font-heading font-semibold mb-4">{title}</h3>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <a href={link.href} className="text-sm text-cocoa-foreground/50 hover:text-gold transition-colors">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h3 className="font-heading font-semibold mb-4">Contact</h3>
            <ul className="space-y-3 text-sm text-cocoa-foreground/50">
              <li>marketing@clickmasters.pk</li>
              <li>Support: 0332-5394285</li>
              <li>Consultation: 0333-1116842</li>
            </ul>
          </div>
        </div>

        <div className="pt-8 text-center text-sm text-cocoa-foreground/30">
          © {new Date().getFullYear()} Clickmasters. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
