import { motion } from "framer-motion";
import { TrendingUp, Clock, Users, DollarSign, Award, MapPin } from "lucide-react";

const highlights = [
  { icon: TrendingUp, value: "98%", label: "Funds to Programs", desc: "of all funds go directly to community programs" },
  { icon: Clock, value: "24/7", label: "Support Available", desc: "round-the-clock community helpline" },
  { icon: Users, value: "50K+", label: "Lives Touched", desc: "individuals impacted by our work" },
  { icon: DollarSign, value: "$2.5M", label: "Raised in 2025", desc: "in community donations last year" },
  { icon: Award, value: "15+", label: "Awards Won", desc: "recognized for community excellence" },
  { icon: MapPin, value: "12", label: "Regions Served", desc: "communities across the country" },
];

const HighlightsSection = () => (
  <section className="py-16 lg:py-20 bg-foreground">
    <div className="container mx-auto px-4 lg:px-8">
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
        {highlights.map((h, i) => (
          <motion.div
            key={h.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.08 }}
            className="text-center group"
          >
            <div className="w-12 h-12 rounded-xl bg-primary-foreground/10 flex items-center justify-center mx-auto mb-3 group-hover:bg-accent/20 transition-colors">
              <h.icon className="w-6 h-6 text-accent" />
            </div>
            <p className="font-display text-2xl lg:text-3xl font-bold text-primary-foreground">{h.value}</p>
            <p className="font-body text-sm font-semibold text-primary-foreground/80 mt-1">{h.label}</p>
            <p className="font-body text-xs text-primary-foreground/50 mt-0.5">{h.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default HighlightsSection;
