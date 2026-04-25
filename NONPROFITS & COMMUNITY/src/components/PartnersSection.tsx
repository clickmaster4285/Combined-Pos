import { motion } from "framer-motion";
import { Award, Building, Handshake, Globe } from "lucide-react";

const partners = [
  "United Way",
  "Feeding America",
  "Habitat for Humanity",
  "Red Cross",
  "Salvation Army",
  "Goodwill",
  "YMCA",
  "Boys & Girls Club",
];

const PartnersSection = () => (
  <section className="py-16 lg:py-20 bg-secondary border-y border-border">
    <div className="container mx-auto px-4 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center mb-12"
      >
        <span className="font-body text-sm font-semibold text-accent uppercase tracking-wider">Trusted Partners</span>
        <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground mt-3">
          Partnering with <span className="text-gradient">Leading Organizations</span>
        </h2>
      </motion.div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 lg:gap-6 mb-12">
        {partners.map((partner, i) => (
          <motion.div
            key={partner}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.05 }}
            className="bg-background rounded-xl border border-border p-6 flex items-center justify-center hover:border-primary/20 hover:shadow-sm transition-all"
          >
            <span className="font-display text-lg font-semibold text-muted-foreground/70">{partner}</span>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {[
          { icon: Award, label: "Certified Nonprofit", value: "501(c)(3)" },
          { icon: Building, label: "Community Centers", value: "8 Locations" },
          { icon: Handshake, label: "Active Partners", value: "45+" },
          { icon: Globe, label: "Communities Served", value: "12 Regions" },
        ].map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.3 + i * 0.1 }}
            className="text-center"
          >
            <stat.icon className="w-6 h-6 text-accent mx-auto mb-2" />
            <p className="font-display text-xl font-bold text-foreground">{stat.value}</p>
            <p className="font-body text-xs text-muted-foreground">{stat.label}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default PartnersSection;
