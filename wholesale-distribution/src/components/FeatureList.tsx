import { CheckCircle2 } from "lucide-react";

const features = [
  "Real-time shipment tracking across all routes",
  "Dedicated account manager for each client",
  "Temperature-controlled storage facilities",
  "Flexible payment terms and credit options",
  "Custom packaging and labeling services",
  "Emergency dispatch for urgent orders",
  "Comprehensive insurance on all shipments",
  "Regular quality audits and compliance checks",
];

const FeatureList = () => (
  <section className="py-24 bg-card">
    <div className="container mx-auto px-4">
      <div className="max-w-5xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-accent font-semibold text-sm uppercase tracking-widest">Features</span>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mt-3 mb-4">
              Everything You Need for <span className="text-gradient-gold">Seamless Distribution</span>
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              Our comprehensive suite of features ensures every aspect of your supply chain is covered with precision and professionalism.
            </p>
          </div>

          <div className="grid gap-3">
            {features.map((f, i) => (
              <div
                key={f}
                className="flex items-center gap-3 bg-secondary rounded-lg px-5 py-3.5 border border-border hover-lift"
              >
                <CheckCircle2 className="h-5 w-5 text-accent shrink-0" />
                <span className="text-foreground text-sm font-medium">{f}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default FeatureList;
