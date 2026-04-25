import { Shield, Award, Headphones, BarChart3, Globe2, Clock } from "lucide-react";

const reasons = [
  { icon: Shield, title: "Industry Certified", desc: "ISO-compliant operations with rigorous quality and safety standards across all facilities." },
  { icon: Award, title: "Award-Winning Service", desc: "Recognized for excellence in supply chain management and customer satisfaction." },
  { icon: Headphones, title: "24/7 Dedicated Support", desc: "Round-the-clock customer service team to handle your queries and logistics needs." },
  { icon: BarChart3, title: "Data-Driven Logistics", desc: "Advanced tracking and analytics to optimize your supply chain efficiency." },
  { icon: Globe2, title: "Global Sourcing Network", desc: "Direct relationships with manufacturers and suppliers worldwide." },
  { icon: Clock, title: "Guaranteed Timelines", desc: "Contractual delivery guarantees with real-time shipment tracking." },
];

const WhyChooseUs = () => (
  <section className="py-24 bg-secondary relative overflow-hidden">
    {/* Decorative elements */}
    <div className="absolute top-0 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
    <div className="absolute bottom-0 left-0 w-72 h-72 bg-highlight/5 rounded-full blur-3xl" />

    <div className="container mx-auto px-4 relative z-10">
      <div className="grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <span className="text-accent font-semibold text-sm uppercase tracking-widest">Why Choose Us</span>
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mt-3 mb-6">
            The Partner Your Business <span className="text-gradient-gold">Deserves</span>
          </h2>
          <p className="text-muted-foreground leading-relaxed mb-8 text-lg">
            We combine decades of logistics expertise with modern technology to deliver
            unmatched wholesale distribution services. Your success is our commitment.
          </p>

          <div className="flex gap-6">
            <a href="#contact" className="gradient-cta inline-flex items-center gap-2 px-8 py-3.5 rounded-lg text-primary font-semibold transition-all hover:shadow-lg hover:shadow-accent/20">
              Get Started
            </a>
            <a href="#services" className="inline-flex items-center gap-2 px-8 py-3.5 rounded-lg border border-border text-foreground font-semibold hover:bg-card transition-all">
              Learn More
            </a>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          {reasons.map((r, i) => (
            <div key={r.title} className="bg-card rounded-xl p-5 border border-border hover-lift group">
              <div className="w-11 h-11 rounded-lg bg-accent/15 flex items-center justify-center mb-3 group-hover:bg-accent/25 transition-colors">
                <r.icon className="h-5 w-5 text-accent" />
              </div>
              <h3 className="font-serif font-semibold text-foreground mb-1.5 text-sm">{r.title}</h3>
              <p className="text-muted-foreground text-xs leading-relaxed">{r.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default WhyChooseUs;
