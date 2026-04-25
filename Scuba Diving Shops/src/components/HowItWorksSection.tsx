import { motion } from "framer-motion";
import { PhoneCall, GraduationCap, Waves, Star } from "lucide-react";

const steps = [
  { icon: PhoneCall, title: "Book & Consult", desc: "Contact us to discuss your diving goals and choose a package." },
  { icon: GraduationCap, title: "Get Trained", desc: "Complete your certification course with our expert instructors." },
  { icon: Waves, title: "Dive In", desc: "Explore stunning underwater landscapes with professional guidance." },
  { icon: Star, title: "Share & Return", desc: "Capture memories and join our community for future adventures." },
];

const HowItWorksSection = () => (
  <section className="section-padding bg-ocean-gradient">
    <div className="container mx-auto">
      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-14">
        <span className="text-secondary text-sm font-semibold uppercase tracking-widest">How It Works</span>
        <h2 className="font-heading text-3xl md:text-4xl font-bold mt-2">Your Journey Starts Here</h2>
      </motion.div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {steps.map((s, i) => (
          <motion.div
            key={s.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.12 }}
            className="text-center relative"
          >
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-secondary/10 border border-secondary/20 flex items-center justify-center relative">
              <s.icon className="w-7 h-7 text-secondary" />
              <span className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-coral text-accent-foreground text-xs font-bold flex items-center justify-center">{i + 1}</span>
            </div>
            <h3 className="font-heading text-lg font-semibold mb-2">{s.title}</h3>
            <p className="text-sm text-muted-foreground">{s.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default HowItWorksSection;
