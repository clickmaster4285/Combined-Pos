import { motion } from "framer-motion";
import { Monitor, Tablet, Smartphone } from "lucide-react";

export default function AccessSection() {
  return (
    <section className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="text-gold font-semibold text-sm uppercase tracking-wider">Accessibility</span>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-foreground mt-3 mb-4">
            Run Your Clinic from Anywhere
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto mb-16">
            Access your clinic dashboard from any device — desktop, tablet, or mobile.
          </p>
        </motion.div>

        <div className="flex flex-wrap justify-center items-end gap-8">
          {[
            { icon: Smartphone, label: "Mobile App", h: "h-48 w-24" },
            { icon: Monitor, label: "Desktop", h: "h-56 w-48" },
            { icon: Tablet, label: "Tablet", h: "h-44 w-32" },
          ].map((d, i) => (
            <motion.div
              key={d.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="flex flex-col items-center"
            >
              <div className={`${d.h} glass-card rounded-3xl flex items-center justify-center shadow-warm float-animation hover-lift`}
                style={{ animationDelay: `${i * 0.5}s` }}
              >
                <d.icon className="w-10 h-10 text-gold" />
              </div>
              <p className="mt-4 font-medium text-foreground">{d.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
