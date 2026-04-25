import { motion } from "framer-motion";
import { UserPlus, PawPrint, Stethoscope, BarChart3 } from "lucide-react";

const steps = [
  { icon: UserPlus, title: "Create Clinic Account", desc: "Set up your clinic profile in minutes with guided onboarding." },
  { icon: PawPrint, title: "Add Pets & Owners", desc: "Import or create pet profiles with full owner contact details." },
  { icon: Stethoscope, title: "Manage Appointments", desc: "Schedule visits, record treatments, and track follow-ups." },
  { icon: BarChart3, title: "Track & Grow", desc: "Monitor reports, revenue, and clinic growth with real-time analytics." },
];

export default function HowItWorksSection() {
  return (
    <section id="how-it-works" className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-gold font-semibold text-sm uppercase tracking-wider">How It Works</span>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-foreground mt-3">
            Get Started in 4 Simple Steps
          </h2>
        </motion.div>

        <div className="relative">
          <div className="hidden md:block absolute top-24 left-[10%] right-[10%] h-0.5 bg-gradient-to-r from-cocoa via-gold to-champagne opacity-30" />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, i) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="text-center relative"
              >
                <div className="relative mx-auto w-16 h-16 rounded-2xl gradient-gold flex items-center justify-center mb-6 shadow-glow-gold">
                  <step.icon className="w-7 h-7 text-gold-foreground" />
                  <span className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-cocoa text-cocoa-foreground text-xs font-bold flex items-center justify-center">
                    {i + 1}
                  </span>
                </div>
                <h3 className="font-heading font-semibold text-lg text-foreground mb-2">{step.title}</h3>
                <p className="text-sm text-muted-foreground">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
