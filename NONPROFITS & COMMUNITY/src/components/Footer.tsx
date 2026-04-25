import { Heart, Phone, Mail, MapPin } from "lucide-react";

const Footer = () => (
  <footer className="bg-foreground py-16">
    <div className="container mx-auto px-4 lg:px-8">
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
        <div>
          <div className="flex items-center gap-2 mb-4">
            <Heart className="w-6 h-6 text-accent" fill="currentColor" />
            <span className="font-display text-xl font-bold text-primary-foreground">
              Community<span className="text-accent">Care</span>
            </span>
          </div>
          <p className="font-body text-sm text-primary-foreground/60 leading-relaxed">
            Supporting communities through meaningful programs that provide essential resources and bring people together.
          </p>
        </div>

        <div>
          <h4 className="font-display text-lg font-semibold text-primary-foreground mb-4">Programs</h4>
          <ul className="space-y-2">
            {["Thrift Store Support", "Food Bank Distribution", "Community Programs", "Museum Gift Shops", "Volunteer Initiatives"].map((item) => (
              <li key={item}><a href="#programs" className="font-body text-sm text-primary-foreground/60 hover:text-accent transition-colors">{item}</a></li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-display text-lg font-semibold text-primary-foreground mb-4">Get Involved</h4>
          <ul className="space-y-2">
            {["Volunteer", "Donate", "Partner With Us", "Community Events", "Newsletter"].map((item) => (
              <li key={item}><a href="#get-involved" className="font-body text-sm text-primary-foreground/60 hover:text-accent transition-colors">{item}</a></li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-display text-lg font-semibold text-primary-foreground mb-4">Contact</h4>
          <div className="space-y-3">
            <div className="flex gap-3 items-start">
              <Phone className="w-4 h-4 text-accent mt-1 shrink-0" />
              <div className="font-body text-sm text-primary-foreground/60">
                <p>0332-5394285</p>
                <p>0333-1116842</p>
              </div>
            </div>
            <div className="flex gap-3 items-start">
              <Mail className="w-4 h-4 text-accent mt-1 shrink-0" />
              <p className="font-body text-sm text-primary-foreground/60">marketing@clickmasters.pk</p>
            </div>
            <div className="flex gap-3 items-start">
              <MapPin className="w-4 h-4 text-accent mt-1 shrink-0" />
              <p className="font-body text-sm text-primary-foreground/60">Main PWD Rd, PWD Housing Society Sector A, Islamabad, Pakistan</p>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-primary-foreground/10 pt-8 text-center">
        <p className="font-body text-sm text-primary-foreground/40">
          © {new Date().getFullYear()} CommunityCare. All rights reserved. Made with ❤️ for our community.
        </p>
      </div>
    </div>
  </footer>
);

export default Footer;
