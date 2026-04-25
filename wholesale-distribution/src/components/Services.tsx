import {
  Package,
  Truck,
  Warehouse,
  UtensilsCrossed,
  ShoppingCart,
  Globe,
  Layers,
  ClipboardList,
  Zap,
} from "lucide-react";

const services = [
  { icon: Package, title: "Bulk Product Supply", desc: "High-volume sourcing for wholesale and retail buyers." },
  { icon: Truck, title: "Nationwide Distribution", desc: "Reliable delivery network reaching every region." },
  { icon: Warehouse, title: "Warehouse Storage & Handling", desc: "Secure, climate-controlled storage facilities." },
  { icon: UtensilsCrossed, title: "Restaurant Supply Chain", desc: "Fresh and dry goods supply for food businesses." },
  { icon: ShoppingCart, title: "Retail Wholesale Delivery", desc: "Efficient delivery to retail chains and stores." },
  { icon: Globe, title: "Import & Export Logistics", desc: "International trade and customs management." },
  { icon: Layers, title: "Inventory Consolidation", desc: "Multi-source inventory into streamlined shipments." },
  { icon: ClipboardList, title: "Custom Bulk Orders", desc: "Tailored order fulfillment for unique requirements." },
  { icon: Zap, title: "Fast Delivery Network", desc: "Express dispatch for time-sensitive shipments." },
];

const Services = () => (
  <section id="services" className="py-24 bg-secondary">
    <div className="container mx-auto px-4">
      <div className="text-center max-w-2xl mx-auto mb-16">
        <span className="text-accent font-semibold text-sm uppercase tracking-widest">What We Offer</span>
        <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mt-3">
          Comprehensive Distribution Services
        </h2>
        <p className="text-muted-foreground mt-4">
          End-to-end wholesale supply chain solutions built for scale, speed, and reliability.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map((s, i) => (
          <div
            key={s.title}
            className="bg-card rounded-xl p-6 border border-border hover-lift group"
          >
            <div className="w-12 h-12 rounded-lg gradient-cta flex items-center justify-center mb-4">
              <s.icon className="h-6 w-6 text-primary" />
            </div>
            <h3 className="font-serif font-semibold text-lg text-foreground mb-2">{s.title}</h3>
            <p className="text-muted-foreground text-sm leading-relaxed">{s.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Services;
