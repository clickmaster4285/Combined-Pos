import { Anchor, Award, ShieldCheck, Globe } from "lucide-react";

const stats = [
  { icon: Anchor, value: "5,000+", label: "Boat Owners Trust Us" },
  { icon: Award, value: "100+", label: "Premium Marine Brands" },
  { icon: ShieldCheck, value: "15+", label: "Years of Excellence" },
  { icon: Globe, value: "30+", label: "Countries Served" },
];

const TrustStrip = () => (
  <section className="relative py-12 px-6 overflow-hidden border-y border-foreground/5">
    <div className="absolute inset-0 bg-card/80" />
    <div className="relative z-10 max-w-6xl mx-auto flex flex-wrap justify-center gap-8 md:gap-16">
      {stats.map((s, i) => (
        <div key={i} className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center group-hover:shadow-glow transition-shadow duration-300">
            <s.icon className="w-5 h-5 text-primary" />
          </div>
          <div>
            <p className="font-display text-xl font-bold text-foreground">{s.value}</p>
            <p className="font-body text-xs text-muted-foreground">{s.label}</p>
          </div>
        </div>
      ))}
    </div>
  </section>
);

export default TrustStrip;
