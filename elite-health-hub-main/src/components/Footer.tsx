import { Code } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();
  
  const footerLinks = [
    { label: "Solutions", href: "#services" },
    { label: "Team", href: "#doctors" },
    { label: "Technology", href: "#diagnostics" },
    { label: "Testimonials", href: "#testimonials" },
    { label: "Contact", href: "#contact" },
    { label: "Privacy Policy", href: "#privacy" },
    { label: "Terms of Service", href: "#terms" },
  ];

  return (
    <footer className="bg-navy pt-12 pb-6 px-4 border-t border-primary/10">
      <div className="container mx-auto">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand Section */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-xl bg-primary flex items-center justify-center">
                <Code className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className="font-heading font-bold text-lg text-white">
                EliteHealth
              </span>
            </div>
            <p className="text-sky-mist/70 text-sm leading-relaxed mb-4 max-w-md">
              Empowering businesses with innovative software solutions. Transform your operations with our cutting-edge technology.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2">
              {footerLinks.slice(0, 5).map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sky-mist/70 hover:text-primary text-sm transition-colors duration-300"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal Links */}
          <div>
            <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">
              Legal
            </h3>
            <ul className="space-y-2">
              {footerLinks.slice(5).map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sky-mist/70 hover:text-primary text-sm transition-colors duration-300"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-primary/10 pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sky-mist/50 text-xs">
            © {currentYear} EliteHealth Company. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-sky-mist/50 hover:text-primary text-xs transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-sky-mist/50 hover:text-primary text-xs transition-colors">
              Terms of Service
            </a>
            <a href="#" className="text-sky-mist/50 hover:text-primary text-xs transition-colors">
              Cookie Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;