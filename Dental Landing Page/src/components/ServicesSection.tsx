import { motion } from "framer-motion";
import { Sparkles, Shield, SmilePlus, Waves, CircleDot, Gem } from "lucide-react";

const services = [
  { icon: Sparkles, title: "Teeth Cleaning & Scaling", desc: "Professional deep cleaning for a fresh, healthy mouth and brighter smile." },
  { icon: Shield, title: "Dental Implants", desc: "Permanent, natural-looking tooth replacements with advanced implant technology." },
  { icon: SmilePlus, title: "Teeth Whitening", desc: "Safe, effective whitening treatments for a dazzling, confident smile." },
  { icon: Waves, title: "Root Canal Treatment", desc: "Pain-free root canal therapy using modern techniques and gentle care." },
  { icon: CircleDot, title: "Braces & Orthodontics", desc: "Straighten your teeth with invisible aligners or traditional braces." },
  { icon: Gem, title: "Cosmetic Dentistry", desc: "Veneers, bonding, and smile makeovers for a picture-perfect look." },
];

const ServicesSection = () => {
  return (
    <section id="services" className="section-padding dental-gradient">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-sm font-semibold tracking-widest uppercase text-primary mb-3 block">Our Services</span>
          <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground mb-4">
            Comprehensive <span className="text-gradient-dental">Dental Treatments</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            From routine cleanings to advanced cosmetic procedures, we offer a full range of dental services.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="glass-card rounded-2xl p-8 group hover:glow-aqua transition-all duration-500 cursor-default"
            >
              <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-5 group-hover:bg-primary/20 transition-colors">
                <service.icon className="w-7 h-7 text-primary animate-pulse-glow rounded-full" />
              </div>
              <h3 className="font-display text-xl font-semibold text-foreground mb-3">{service.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{service.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
