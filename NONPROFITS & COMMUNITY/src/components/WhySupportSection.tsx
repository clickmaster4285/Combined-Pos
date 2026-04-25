import { motion } from "framer-motion";
import { Eye, Users, BarChart3, Shield, Network, HeartHandshake } from "lucide-react";

const reasons = [
  { icon: Eye, title: "Transparent Operations", desc: "Every donation is tracked and reported. Full transparency in how funds are used." },
  { icon: Users, title: "Community-Driven", desc: "Our programs are designed by and for the community, ensuring relevance and impact." },
  { icon: BarChart3, title: "Real Impact", desc: "Measurable results that make a tangible difference in people's lives." },
  { icon: Shield, title: "Trusted Organization", desc: "Years of dedicated service and strong community relationships built on trust." },
  { icon: Network, title: "Volunteer Network", desc: "A passionate network of volunteers dedicated to serving others." },
  { icon: HeartHandshake, title: "Inclusive Approach", desc: "Programs designed to reach and support everyone, regardless of background." },
];

const WhySupportSection = () => (
  <section className="py-20 lg:py-28 bg-surface">
    <div className="container mx-auto px-4 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center max-w-2xl mx-auto mb-16"
      >
        <span className="font-body text-sm font-semibold text-accent uppercase tracking-wider">Why Us</span>
        <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mt-3">
          Why <span className="text-gradient">Support Us</span>
        </h2>
      </motion.div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {reasons.map((r, i) => (
          <motion.div
            key={r.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            className="flex gap-4 bg-background rounded-xl p-6 border border-border"
          >
            <div className="w-12 h-12 shrink-0 rounded-lg bg-accent/20 flex items-center justify-center">
              <r.icon className="w-6 h-6 text-accent" />
            </div>
            <div>
              <h3 className="font-display text-lg font-semibold text-foreground mb-1">{r.title}</h3>
              <p className="font-body text-sm text-muted-foreground">{r.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default WhySupportSection;
