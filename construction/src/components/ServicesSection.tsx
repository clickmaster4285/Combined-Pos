import { motion } from "framer-motion";
import { Container, TruckIcon, Store, Warehouse, ClipboardList, Route } from "lucide-react";

const services = [
  { icon: Container, title: "Bulk Material Supply", desc: "Large-scale material sourcing for major construction projects and trade retailers." },
  { icon: TruckIcon, title: "Construction Site Delivery", desc: "Direct delivery coordination to active job sites with scheduling flexibility." },
  { icon: Store, title: "Retail Trade Supply", desc: "Consistent, on-demand stock replenishment for retail construction stores." },
  { icon: Warehouse, title: "Warehouse Storage", desc: "Secure, climate-controlled storage and handling for large inventory volumes." },
  { icon: ClipboardList, title: "Custom Contractor Orders", desc: "Tailored material packages designed for specific project requirements." },
  { icon: Route, title: "Fast Logistics Network", desc: "Optimized supply chain routes for rapid order fulfillment across regions." },
];

const ServicesSection = () => (
  <section id="services" className="py-20 md:py-28 bg-background industrial-texture">
    <div className="container mx-auto px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <span className="text-accent font-semibold text-sm tracking-widest uppercase">What We Offer</span>
        <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-foreground mt-3">
          Our Services
        </h2>
        <div className="w-16 h-1 gradient-cta mx-auto mt-4 rounded-full" />
        <p className="text-muted-foreground mt-6 max-w-2xl mx-auto text-lg">
          End-to-end construction supply solutions designed for scale and reliability.
        </p>
      </motion.div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
        {services.map((s, i) => (
          <motion.div
            key={s.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
            className="group bg-card rounded-2xl p-8 shadow-card hover:shadow-card-hover hover:-translate-y-2 transition-all duration-300 border border-border relative overflow-hidden"
          >
            <div className="absolute bottom-0 left-0 w-full h-1 gradient-cta scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-500" />
            <div className="w-14 h-14 rounded-xl bg-primary flex items-center justify-center mb-5 group-hover:gradient-cta transition-all shadow-md">
              <s.icon className="w-7 h-7 text-primary-foreground" strokeWidth={1.5} />
            </div>
            <h3 className="font-display text-2xl text-foreground mb-3">{s.title}</h3>
            <p className="text-muted-foreground text-sm leading-relaxed">{s.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default ServicesSection;
