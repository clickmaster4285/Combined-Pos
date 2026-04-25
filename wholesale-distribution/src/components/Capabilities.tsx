import { Boxes, Thermometer, Zap, Users, ShieldCheck, Settings } from "lucide-react";

const caps = [
  { icon: Boxes, title: "Large-Scale Inventory Handling", desc: "Managing millions of SKUs with precision." },
  { icon: Thermometer, title: "Cold & Dry Storage Solutions", desc: "Temperature-controlled facilities for perishables." },
  { icon: Zap, title: "Fast Bulk Dispatch System", desc: "Same-day processing for urgent orders." },
  { icon: Users, title: "Multi-Client Supply Handling", desc: "Serving multiple businesses simultaneously." },
  { icon: ShieldCheck, title: "Quality Control Inspection", desc: "Rigorous checks before every shipment." },
  { icon: Settings, title: "Logistics Coordination", desc: "End-to-end supply chain orchestration." },
];

const Capabilities = () => (
  <section id="industries" className="py-24 bg-secondary">
    <div className="container mx-auto px-4">
      <div className="text-center max-w-2xl mx-auto mb-16">
        <span className="text-accent font-semibold text-sm uppercase tracking-widest">Capabilities</span>
        <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mt-3">
          Built for Industrial Scale
        </h2>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {caps.map((c) => (
          <div key={c.title} className="bg-card rounded-xl p-6 border border-border hover-lift">
            <c.icon className="h-8 w-8 text-accent mb-4" />
            <h3 className="font-serif font-semibold text-foreground mb-2">{c.title}</h3>
            <p className="text-muted-foreground text-sm">{c.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Capabilities;
