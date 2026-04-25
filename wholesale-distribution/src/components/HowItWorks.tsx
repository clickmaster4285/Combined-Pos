import { ClipboardList, Search, Package, Truck } from "lucide-react";

const steps = [
  { icon: ClipboardList, title: "Receive Bulk Order Request", desc: "Clients submit requirements through our streamlined ordering process." },
  { icon: Search, title: "Source & Prepare Inventory", desc: "We source products from trusted suppliers and prepare stock." },
  { icon: Package, title: "Warehouse Processing & Packaging", desc: "Items are inspected, packaged, and staged for dispatch." },
  { icon: Truck, title: "Delivery & Distribution", desc: "Reliable fleet delivers goods on schedule to your location." },
];

const HowItWorks = () => (
  <section className="py-24 bg-card">
    <div className="container mx-auto px-4">
      <div className="text-center max-w-2xl mx-auto mb-16">
        <span className="text-accent font-semibold text-sm uppercase tracking-widest">Process</span>
        <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mt-3">
          How It Works
        </h2>
      </div>

      <div className="grid md:grid-cols-4 gap-8 relative">
        {/* Connection line */}
        <div className="hidden md:block absolute top-10 left-[12.5%] right-[12.5%] h-0.5 bg-gradient-to-r from-accent via-highlight to-accent" />

        {steps.map((s, i) => (
          <div key={s.title} className="relative text-center group">
            <div className="w-20 h-20 mx-auto rounded-full gradient-cta flex items-center justify-center mb-6 relative z-10 group-hover:scale-110 transition-transform">
              <s.icon className="h-8 w-8 text-primary" />
            </div>
            <div className="text-accent font-bold text-sm mb-2">Step {i + 1}</div>
            <h3 className="font-serif font-semibold text-foreground mb-2">{s.title}</h3>
            <p className="text-muted-foreground text-sm">{s.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default HowItWorks;
