import { HardHat } from "lucide-react";

const Footer = () => (
  <footer className="gradient-steel pt-16 pb-8">
    <div className="container mx-auto px-4">
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
        {/* Company */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <HardHat className="w-6 h-6 text-accent" />
            <span className="font-display text-lg text-primary-foreground">CLICKMASTERS CONSTRUCTION</span>
          </div>
          <p className="text-concrete/60 text-sm leading-relaxed">
            A trusted construction and trade supply network delivering essential building materials
            with speed and reliability.
          </p>
        </div>

        {/* Industries */}
        <div>
          <h4 className="font-display text-lg text-primary-foreground mb-4">Industries</h4>
          <ul className="space-y-2 text-concrete/60 text-sm">
            {["Lumber Yards", "Tile Showrooms", "Flooring Stores", "Paint Stores", "Electrical Supply", "Plumbing Supply"].map((i) => (
              <li key={i}><a href="#industries" className="hover:text-accent transition-colors">{i}</a></li>
            ))}
          </ul>
        </div>

        {/* Services */}
        <div>
          <h4 className="font-display text-lg text-primary-foreground mb-4">Services</h4>
          <ul className="space-y-2 text-concrete/60 text-sm">
            {["Bulk Supply", "Site Delivery", "Retail Supply", "Warehouse Storage", "Custom Orders", "Fast Logistics"].map((s) => (
              <li key={s}><a href="#services" className="hover:text-accent transition-colors">{s}</a></li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="font-display text-lg text-primary-foreground mb-4">Contact</h4>
          <ul className="space-y-2 text-concrete/60 text-sm">
            <li>📞 0332-5394285</li>
            <li>📞 0333-1116842</li>
            <li>✉️ marketing@clickmasters.pk</li>
            <li>📍 Main PWD Rd, Islamabad, Pakistan</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-accent/10 pt-6 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-concrete/40 text-xs">
          © {new Date().getFullYear()} ClickMasters Construction. All rights reserved.
        </p>
        <div className="flex gap-6 text-concrete/40 text-xs">
          <a href="#" className="hover:text-accent transition-colors">Terms of Service</a>
          <a href="#" className="hover:text-accent transition-colors">Privacy Policy</a>
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;
