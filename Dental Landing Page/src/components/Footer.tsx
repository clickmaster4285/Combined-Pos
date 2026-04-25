import { Phone, Mail, MapPin } from "lucide-react";

const Footer = () => (
  <footer className="bg-foreground text-primary-foreground pt-16 pb-8">
    <div className="container mx-auto px-4">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
        {/* Brand */}
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <span className="text-2xl">🦷</span>
            <span className="font-display text-xl font-bold">Majestic Dental Care</span>
          </div>
          <p className="text-sm text-primary-foreground/60 leading-relaxed">
            Advanced dentistry with pain-free treatments, expert dentists, and modern technology designed for your comfort.
          </p>
        </div>

        {/* Quick Links */}
        <div className="space-y-4">
          <h4 className="font-display font-semibold text-lg">Quick Links</h4>
          <ul className="space-y-2 text-sm text-primary-foreground/60">
            {["Services", "Our Dentists", "Reviews", "Book Appointment", "Contact"].map((link) => (
              <li key={link}>
                <a
                  href={`#${link.toLowerCase().replace(/\s+/g, "-")}`}
                  className="hover:text-primary transition-colors duration-200"
                >
                  {link}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Treatments */}
        <div className="space-y-4">
          <h4 className="font-display font-semibold text-lg">Treatments</h4>
          <ul className="space-y-2 text-sm text-primary-foreground/60">
            {["Teeth Cleaning", "Dental Implants", "Teeth Whitening", "Root Canal", "Braces & Orthodontics", "Cosmetic Dentistry"].map((t) => (
              <li key={t} className="hover:text-primary transition-colors duration-200 cursor-pointer">{t}</li>
            ))}
          </ul>
        </div>

        {/* Contact Info */}
        <div className="space-y-4">
          <h4 className="font-display font-semibold text-lg">Contact Us</h4>
          <div className="space-y-3 text-sm text-primary-foreground/60">
            <div className="flex items-start gap-3">
              <MapPin className="w-4 h-4 mt-0.5 text-primary shrink-0" />
              <span>Main PWD Rd, PWD Housing Society Sector A, Islamabad, Pakistan</span>
            </div>
            <div className="flex items-center gap-3">
              <Phone className="w-4 h-4 text-primary shrink-0" />
              <span>0332-5394285</span>
            </div>
            <div className="flex items-center gap-3">
              <Mail className="w-4 h-4 text-primary shrink-0" />
              <span>marketing@clickmasters.pk</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-primary-foreground/10 pt-6 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-primary-foreground/40">
        <p>© {new Date().getFullYear()} Majestic Dental Care. All rights reserved.</p>
        <div className="flex gap-6">
          <span className="hover:text-primary-foreground/70 cursor-pointer transition-colors">Privacy Policy</span>
          <span className="hover:text-primary-foreground/70 cursor-pointer transition-colors">Terms of Service</span>
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;
