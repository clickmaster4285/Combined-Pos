import { motion } from "framer-motion";
import { Heart, Shield, Zap } from "lucide-react";

export default function AboutSection() {
  return (
    <section className="py-24 gradient-champagne">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-gold font-semibold text-sm uppercase tracking-wider">About Us</span>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-foreground mt-3 mb-6">
              Built for Those Who Care
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-8">
              Veterinary care is more than treatment — it is trust, compassion, and responsibility. Our system is designed to reduce workload and improve animal care using intelligent automation.
            </p>
            <div className="space-y-4">
              {[
                { icon: Heart, text: "Passionate about animal welfare" },
                { icon: Shield, text: "Trusted by 500+ clinics worldwide" },
                { icon: Zap, text: "Powered by cutting-edge AI technology" },
              ].map((item) => (
                <div key={item.text} className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-xl bg-gold/10 flex items-center justify-center">
                    <item.icon className="w-4 h-4 text-gold" />
                  </div>
                  <span className="text-foreground font-medium text-sm">{item.text}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 gap-4"
          >
            {[
              { num: "500+", label: "Clinics Served" },
              { num: "50K+", label: "Pets Managed" },
              { num: "99.9%", label: "Uptime" },
              { num: "24/7", label: "Support" },
            ].map((s) => (
              <div key={s.label} className="glass-card p-6 rounded-3xl text-center hover-lift shadow-warm">
                <p className="font-heading text-3xl font-bold text-gradient-gold">{s.num}</p>
                <p className="text-sm text-muted-foreground mt-1">{s.label}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
