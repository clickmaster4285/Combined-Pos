import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Star } from "lucide-react";

const testimonials = [
  {
    quote: "MARINE & BOATING transformed how we manage our 200+ charters per year. The clarity and control are unmatched.",
    name: "Sarah Mitchell",
    role: "Director, Harbor Marine",
  },
  {
    quote: "Our team's efficiency doubled within the first month. The management system is lightning fast and incredibly intuitive.",
    name: "James Chen",
    role: "GM, Coastal Yachts",
  },
  {
    quote: "The analytics alone justified the investment. We now make data-driven decisions that have boosted our revenue by 30%.",
    name: "Emily Rodriguez",
    role: "Owner, Bayview Boating",
  },
];

export default function Testimonials() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="testimonials" ref={ref} className="relative py-28 overflow-hidden">
      <div className="absolute inset-0 gradient-ocean-radial" />
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 80% 20%, oklch(0.5 0.12 55 / 8%) 0%, transparent 60%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="text-sm text-aqua tracking-widest uppercase mb-3">Testimonials</p>
          <h2 className="font-display text-3xl sm:text-5xl font-bold">
            Loved by venue <span className="text-gradient-aqua-copper">professionals</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: i * 0.12 }}
              className="glass-panel p-8 border-glow flex flex-col"
            >
              <div className="flex gap-1 mb-4">
                {Array.from({ length: 5 }).map((_, j) => (
                  <Star key={j} className="w-4 h-4 fill-copper text-copper" />
                ))}
              </div>
              <blockquote className="text-sm text-foreground/90 leading-relaxed mb-6 flex-1">
                "{t.quote}"
              </blockquote>
              <div>
                <div className="font-display font-semibold text-sm">{t.name}</div>
                <div className="text-xs text-muted-foreground">{t.role}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
