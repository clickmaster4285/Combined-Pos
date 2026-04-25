import { motion } from "framer-motion";
import { Brain, Bell, PackageSearch, HeartPulse } from "lucide-react";

const aiFeatures = [
  { icon: Brain, title: "AI Treatment Suggestions", desc: "Get intelligent treatment recommendations based on symptoms and history." },
  { icon: Bell, title: "Vaccination Reminders", desc: "Automated alerts for upcoming vaccinations and booster shots." },
  { icon: PackageSearch, title: "Inventory Predictions", desc: "AI predicts stock needs before you run out of essential supplies." },
  { icon: HeartPulse, title: "Behavior Insights", desc: "Track and analyze patient behavior patterns for better care." },
];

export default function AISection() {
  return (
    <section className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-gold font-semibold text-sm uppercase tracking-wider">AI-Powered</span>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-foreground mt-3 mb-6">
              AI That Helps You Care Smarter
            </h2>
            <div className="space-y-5">
              {aiFeatures.map((f, i) => (
                <motion.div
                  key={f.title}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex gap-4 p-4 rounded-2xl hover:bg-champagne/50 transition-colors"
                >
                  <div className="w-12 h-12 rounded-2xl bg-gold/10 flex items-center justify-center shrink-0">
                    <f.icon className="w-6 h-6 text-gold" />
                  </div>
                  <div>
                    <h3 className="font-heading font-semibold text-foreground">{f.title}</h3>
                    <p className="text-sm text-muted-foreground mt-1">{f.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="gradient-dark rounded-3xl p-8 shadow-glow-gold">
              <div className="space-y-4">
                {[
                  { label: "Analyzing patient data...", progress: 92 },
                  { label: "Treatment recommendation ready", progress: 100 },
                  { label: "Vaccination schedule optimized", progress: 78 },
                ].map((item, i) => (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 + i * 0.2 }}
                    className="glass-card-dark p-4 rounded-2xl"
                  >
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-cocoa-foreground/80">{item.label}</span>
                      <span className="text-gold font-semibold">{item.progress}%</span>
                    </div>
                    <div className="h-2 bg-cocoa/50 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${item.progress}%` }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.5 + i * 0.2, duration: 1 }}
                        className="h-full rounded-full gradient-gold"
                      />
                    </div>
                  </motion.div>
                ))}
                <div className="mt-6 p-4 rounded-2xl border border-gold/20 bg-gold/5">
                  <p className="text-gold text-sm font-medium">🧠 AI Recommendation</p>
                  <p className="text-cocoa-foreground/70 text-sm mt-1">
                    Based on Max's history, consider a dental checkup within 2 weeks and update rabies vaccination.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
