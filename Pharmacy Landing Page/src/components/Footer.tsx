import { ShieldPlus, Phone, Mail, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto max-w-7xl px-4 py-12 md:px-8">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <ShieldPlus className="h-7 w-7 text-primary" />
              <span className="font-display text-lg font-bold text-foreground">Majestic Pharmacy</span>
            </div>
            <p className="text-sm leading-relaxed text-muted-foreground">
              Your trusted partner for genuine medicines, fast delivery, and expert healthcare support.
            </p>
          </div>

          <div>
            <h4 className="mb-4 font-semibold text-foreground">Quick Links</h4>
            <div className="flex flex-col gap-2">
              {["Services", "Products", "Delivery", "Reviews", "Contact"].map((l) => (
                <a key={l} href={`#${l.toLowerCase()}`} className="text-sm text-muted-foreground transition hover:text-primary">
                  {l}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="mb-4 font-semibold text-foreground">Services</h4>
            <div className="flex flex-col gap-2">
              {["Prescription Medicines", "OTC Medicines", "Doctor Consultation", "Lab Tests", "Home Delivery"].map((s) => (
                <span key={s} className="text-sm text-muted-foreground">{s}</span>
              ))}
            </div>
          </div>

          <div>
            <h4 className="mb-4 font-semibold text-foreground">Contact</h4>
            <div className="flex flex-col gap-3">
              <div className="flex items-start gap-2 text-sm text-muted-foreground">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <span>PWD Housing Society, Islamabad, Pakistan</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Phone className="h-4 w-4 text-primary" />
                <span>0332-5394285</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Mail className="h-4 w-4 text-primary" />
                <span>marketing@clickmasters.pk</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-border pt-6 text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} Majestic Pharmacy. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
