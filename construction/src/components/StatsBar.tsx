import { motion } from "framer-motion";
import { Building2, Users, TruckIcon, Award } from "lucide-react";

const stats = [
  { icon: Building2, num: "500+", label: "Projects Completed" },
  { icon: Users, num: "200+", label: "Trade Partners" },
  { icon: TruckIcon, num: "10K+", label: "Deliveries Made" },
  { icon: Award, num: "15+", label: "Years of Experience" },
];

const StatsBar = () => (
  <section className="py-14 bg-primary relative overflow-hidden">
    <div className="absolute inset-0 bg-gradient-to-r from-accent/5 via-transparent to-accent/5" />
    <div className="container mx-auto px-4 relative z-10">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="text-center"
          >
            <s.icon className="w-8 h-8 text-accent mx-auto mb-3" strokeWidth={1.5} />
            <p className="font-display text-4xl md:text-5xl text-primary-foreground">{s.num}</p>
            <p className="text-concrete/50 text-sm mt-2 font-medium">{s.label}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default StatsBar;
