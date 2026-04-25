import { Clock, CheckCircle, TrendingUp, Link, Smile } from "lucide-react";

const benefits = [
  { icon: Clock, title: "Reduce Supply Delays", desc: "Streamlined logistics cut lead times significantly." },
  { icon: CheckCircle, title: "Ensure Bulk Availability", desc: "Never run out of stock with our reliable sourcing." },
  { icon: TrendingUp, title: "Improve Business Efficiency", desc: "Optimized operations drive better margins." },
  { icon: Link, title: "Reliable Distribution Chain", desc: "Consistent, on-time delivery you can depend on." },
  { icon: Smile, title: "Lower Operational Stress", desc: "Let us handle logistics while you grow your business." },
];

const Benefits = () => (
  <section className="py-24 bg-secondary">
    <div className="container mx-auto px-4">
      <div className="text-center max-w-2xl mx-auto mb-16">
        <span className="text-accent font-semibold text-sm uppercase tracking-widest">Benefits</span>
        <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mt-3">
          Why Businesses Choose Us
        </h2>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
        {benefits.map((b) => (
          <div key={b.title} className="flex gap-4 items-start bg-card rounded-xl p-6 border border-border hover-lift">
            <div className="w-10 h-10 rounded-lg bg-accent/20 flex items-center justify-center shrink-0">
              <b.icon className="h-5 w-5 text-accent" />
            </div>
            <div>
              <h3 className="font-serif font-semibold text-foreground mb-1">{b.title}</h3>
              <p className="text-muted-foreground text-sm">{b.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Benefits;
