import { motion } from "framer-motion";
import { Award, Wrench, Compass, ShieldCheck } from "lucide-react";

const items = [
  { icon: Award, title: "Certified Instructors", desc: "PADI & SSI certified professionals with years of experience." },
  { icon: Wrench, title: "Premium Equipment", desc: "Top-tier scuba gear maintained to the highest standards." },
  { icon: Compass, title: "Guided Dive Tours", desc: "Explore stunning dive sites with expert-led adventures." },
  { icon: ShieldCheck, title: "Safety First", desc: "Comprehensive safety protocols for every single dive." },
];

const cardVariants = {
  hidden: { opacity: 0, y: 40, scale: 0.9 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      delay: i * 0.15,
      duration: 0.6,
      type: "spring",
      stiffness: 150,
      damping: 18,
    },
  }),
};

const HighlightsSection = () => (
  <section className="section-padding bg-ocean-gradient relative overflow-hidden">
    {/* Background glow */}
    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-secondary/5 blur-[120px] pointer-events-none" />

    <div className="container mx-auto relative z-10">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center mb-12"
      >
        <span className="text-secondary text-sm font-semibold tracking-widest uppercase">Why Choose Us</span>
        <h2 className="font-heading text-3xl md:text-4xl font-bold mt-2">Premium Diving Experience</h2>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {items.map((item, i) => (
          <motion.div
            key={item.title}
            custom={i}
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            whileHover={{ y: -8, transition: { duration: 0.3 } }}
            className="glass rounded-2xl p-8 text-center group cursor-pointer relative overflow-hidden"
          >
            {/* Hover glow overlay */}
            <div className="absolute inset-0 bg-secondary/0 group-hover:bg-secondary/5 transition-colors duration-500 rounded-2xl" />

            <motion.div
              className="w-16 h-16 mx-auto mb-5 rounded-2xl bg-secondary/10 flex items-center justify-center group-hover:bg-secondary/20 transition-all duration-300 relative z-10"
              whileHover={{ rotate: [0, -10, 10, 0], transition: { duration: 0.5 } }}
            >
              <item.icon className="w-8 h-8 text-secondary" />
            </motion.div>
            <h3 className="font-heading text-xl font-semibold mb-3 relative z-10">{item.title}</h3>
            <p className="text-sm text-muted-foreground leading-relaxed relative z-10">{item.desc}</p>

            {/* Bottom accent line */}
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 group-hover:w-1/2 h-[2px] bg-secondary transition-all duration-500 rounded-full" />
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default HighlightsSection;
