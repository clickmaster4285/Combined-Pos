import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import {
  CreditCard,
  CalendarCheck,
  BarChart3,
  Users,
  ShieldCheck,
  Zap,
} from "lucide-react";

const features = [
  {
    icon: CreditCard,
    title: "Smart POS System",
    desc: "Lightning-fast transactions with integrated payment processing for every service type.",
  },
  {
    icon: CalendarCheck,
    title: "Booking Scheduling",
    desc: "Drag-and-drop calendar with automated conflict detection and resource allocation.",
  },
  {
    icon: BarChart3,
    title: "Real-Time Analytics",
    desc: "Deep insights into revenue, utilization, and customer satisfaction at a glance.",
  },
  {
    icon: Users,
    title: "Customer Management",
    desc: "Seamless customer profiles, preferences, and booking tracking in one place.",
  },
  {
    icon: ShieldCheck,
    title: "Secure & Compliant",
    desc: "Enterprise-grade security with PCI compliance and encrypted data storage.",
  },
  {
    icon: Zap,
    title: "Instant Setup",
    desc: "Go live in minutes with guided onboarding and white-glove migration support.",
  },
];

export default function Features() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="features" ref={ref} className="relative py-28 overflow-hidden">
      <div className="absolute inset-0 gradient-ocean-radial" />
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 40% 40% at 50% 0%, oklch(0.5 0.14 185 / 8%) 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="text-sm text-aqua tracking-widest uppercase mb-3">Features</p>
          <h2 className="font-display text-3xl sm:text-5xl font-bold mb-4">
            Everything you need to{" "}
            <span className="text-gradient-aqua-copper">command your marine business</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Powerful tools that work together seamlessly, designed for the demands of marine and boating businesses.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: i * 0.08 }}
              className="glass-panel p-8 border-glow group hover:scale-[1.02] transition-transform duration-300 shimmer"
            >
              <div className="w-12 h-12 rounded-xl gradient-aqua-copper flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                <f.icon className="w-6 h-6 text-primary-foreground" />
              </div>
              <h3 className="font-display text-xl font-semibold mb-2">{f.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
