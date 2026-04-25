import { motion } from "framer-motion";
import { Clock, CalendarCheck, HeartPulse, TrendingUp, MessageSquare } from "lucide-react";

const benefits = [
  { icon: Clock, title: "Save Time Daily", desc: "Automate repetitive tasks and focus on patient care." },
  { icon: CalendarCheck, title: "Reduce Missed Appointments", desc: "Smart reminders reduce no-shows by up to 60%." },
  { icon: HeartPulse, title: "Improve Pet Care", desc: "Better data means better treatment decisions." },
  { icon: TrendingUp, title: "Increase Revenue", desc: "Optimize operations and grow your bottom line." },
  { icon: MessageSquare, title: "Enhance Communication", desc: "Keep clients informed with automated updates." },
];

export default function BenefitsSection() {
  return (
    <section className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-gold font-semibold text-sm uppercase tracking-wider">Benefits</span>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-foreground mt-3">
            Why Clinics Choose Clickmasters
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {benefits.map((b, i) => (
            <motion.div
              key={b.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass-card p-6 rounded-3xl hover-lift text-center shadow-warm"
            >
              <div className="w-14 h-14 rounded-2xl gradient-gold flex items-center justify-center mx-auto mb-4 shadow-glow-gold">
                <b.icon className="w-6 h-6 text-gold-foreground" />
              </div>
              <h3 className="font-heading font-semibold text-lg text-foreground mb-2">{b.title}</h3>
              <p className="text-sm text-muted-foreground">{b.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
