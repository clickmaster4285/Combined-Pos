import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Compass, Eye, Waves, Settings } from "lucide-react";

const benefits = [
  { icon: Compass, title: "Complete Control", desc: "Manage every aspect of your marine operations from a single, intuitive platform." },
  { icon: Eye, title: "Crystal Clarity", desc: "Real-time visibility into bookings, revenue, and team performance." },
  { icon: Waves, title: "Smooth Operations", desc: "Automate repetitive tasks and let your team focus on exceptional marine services." },
  { icon: Settings, title: "Effortless Precision", desc: "Fine-tune every detail with granular settings and customizable workflows." },
];

export default function Benefits() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="benefits" ref={ref} className="relative py-28 overflow-hidden">
      <div className="absolute inset-0 gradient-ocean-radial" />

      <div className="relative z-10 mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="text-sm text-aqua tracking-widest uppercase mb-3">Benefits</p>
          <h2 className="font-display text-3xl sm:text-5xl font-bold">
            Why businesses choose{" "}
            <span className="text-gradient-aqua-copper">MARINE & BOATING</span>
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 gap-6">
          {benefits.map((b, i) => (
            <motion.div
              key={b.title}
              initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.7, delay: i * 0.1 }}
              className="glass-panel p-8 border-glow flex gap-5 group hover:scale-[1.01] transition-transform"
            >
              <div className="w-14 h-14 shrink-0 rounded-xl gradient-aqua-copper flex items-center justify-center group-hover:scale-110 transition-transform">
                <b.icon className="w-7 h-7 text-primary-foreground" />
              </div>
              <div>
                <h3 className="font-display text-xl font-semibold mb-2">{b.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{b.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
