import { Package } from "lucide-react";

const Footer = () => (
  <footer className="gradient-footer text-secondary/70 pt-16 pb-8">
    <div className="container mx-auto px-4">
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
        {/* Company */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <Package className="h-6 w-6 text-accent" />
            <span className="text-lg font-serif font-bold text-secondary">
              WholeSale<span className="text-gradient-gold">Pro</span>
            </span>
          </div>
          <p className="text-sm leading-relaxed">
            Trusted wholesale and distribution partner delivering high-volume goods with speed and reliability.
          </p>
        </div>

        {/* Services */}
        <div>
          <h4 className="font-serif font-semibold text-secondary mb-4">Services</h4>
          <ul className="space-y-2 text-sm">
            {["Bulk Product Supply", "Nationwide Distribution", "Warehouse Storage", "Restaurant Supply", "Import & Export"].map((s) => (
              <li key={s}>
                <a href="#services" className="hover:text-accent transition-colors">{s}</a>
              </li>
            ))}
          </ul>
        </div>

        {/* Industries */}
        <div>
          <h4 className="font-serif font-semibold text-secondary mb-4">Industries</h4>
          <ul className="space-y-2 text-sm">
            {["Wholesale Clubs", "Cash & Carry Stores", "Restaurant Chains", "Retail Stores", "Hospitality"].map((s) => (
              <li key={s}>
                <a href="#industries" className="hover:text-accent transition-colors">{s}</a>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="font-serif font-semibold text-secondary mb-4">Contact</h4>
          <ul className="space-y-2 text-sm">
            <li>0332-5394285</li>
            <li>0333-1116842</li>
            <li>marketing@clickmasters.pk</li>
            <li>Islamabad, Pakistan</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-accent/20 pt-6 text-center text-sm">
        © {new Date().getFullYear()} WholeSalePro. All rights reserved.
      </div>
    </div>
  </footer>
);

export default Footer;
