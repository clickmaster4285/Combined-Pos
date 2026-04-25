import { motion } from "framer-motion";
import {
  Calendar, FileHeart, Syringe, CreditCard, Package, Building2,
  Users, History, Brain,
} from "lucide-react";

const features = [
  { icon: Calendar, title: "Appointment Scheduling", desc: "Smart calendar with automated reminders and conflict detection." },
  { icon: FileHeart, title: "Digital Pet Records", desc: "Complete medical history, lab results, and treatment plans." },
  { icon: Syringe, title: "Vaccination Tracking", desc: "Automated vaccination schedules and alert notifications." },
  { icon: CreditCard, title: "Billing & POS System", desc: "Integrated point-of-sale with invoicing and payment processing." },
  { icon: Package, title: "Inventory Management", desc: "Real-time stock tracking with reorder alerts and reporting." },
  { icon: Building2, title: "Multi-Branch Support", desc: "Manage multiple clinic locations from a single dashboard." },
  { icon: Users, title: "Staff Management", desc: "Role-based access, scheduling, and performance tracking." },
  { icon: History, title: "Customer History", desc: "Full client interaction history for personalized service." },
  { icon: Brain, title: "AI Health Insights", desc: "AI-powered treatment suggestions and predictive analytics." },
];

export default function FeaturesSection() {
  return (
    <section id="features" className="py-24 gradient-champagne">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-gold font-semibold text-sm uppercase tracking-wider">Features</span>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-foreground mt-3">
            Everything Your Clinic Needs
          </h2>
          <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
            A comprehensive suite of tools designed to streamline every aspect of veterinary clinic management.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="glass-card p-6 rounded-3xl hover-lift group shadow-warm"
            >
              <div className="w-12 h-12 rounded-2xl bg-gold/10 flex items-center justify-center mb-4 group-hover:bg-gold/20 transition-colors">
                <f.icon className="w-6 h-6 text-gold" />
              </div>
              <h3 className="font-heading font-semibold text-lg text-foreground mb-2">{f.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
