import { Store, UtensilsCrossed, ShoppingBag, Building2, Plane, Hospital } from "lucide-react";

const industries = [
  { icon: Store, name: "Wholesale Clubs", desc: "Large-scale product supply for wholesale membership stores and bulk retail outlets.", color: "bg-accent/10" },
  { icon: UtensilsCrossed, name: "Restaurant Chains", desc: "Fresh produce, dry goods, and specialty items for food service businesses.", color: "bg-highlight/10" },
  { icon: ShoppingBag, name: "Cash & Carry Stores", desc: "Reliable inventory supply for self-service wholesale stores.", color: "bg-accent/10" },
  { icon: Building2, name: "Retail Chains", desc: "Consistent distribution to multi-location retail businesses.", color: "bg-highlight/10" },
  { icon: Plane, name: "Import/Export", desc: "International trade logistics and customs management services.", color: "bg-accent/10" },
  { icon: Hospital, name: "Hospitality & Hotels", desc: "Bulk supplies for hotel chains, resorts, and hospitality businesses.", color: "bg-highlight/10" },
];

const IndustriesServed = () => (
  <section className="py-24 gradient-hero text-secondary">
    <div className="container mx-auto px-4">
      <div className="text-center max-w-2xl mx-auto mb-16">
        <span className="text-accent font-semibold text-sm uppercase tracking-widest">Industries</span>
        <h2 className="text-3xl md:text-4xl font-serif font-bold mt-3">
          Industries We Serve
        </h2>
        <p className="text-secondary/60 mt-4">
          From wholesale clubs to restaurant chains, we power supply chains across diverse industries.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
        {industries.map((ind) => (
          <div
            key={ind.name}
            className="bg-primary/40 border border-accent/15 rounded-2xl p-8 hover-lift group backdrop-blur-sm"
          >
            <div className="w-14 h-14 rounded-xl bg-accent/20 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
              <ind.icon className="h-7 w-7 text-accent" />
            </div>
            <h3 className="font-serif font-bold text-xl text-secondary mb-3">{ind.name}</h3>
            <p className="text-secondary/60 text-sm leading-relaxed">{ind.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default IndustriesServed;
