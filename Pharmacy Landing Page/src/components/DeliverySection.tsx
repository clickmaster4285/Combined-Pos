import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Clock, Shield, MapPin, Zap } from "lucide-react";
import deliveryImg from "@/assets/delivery-map.jpg";

const badges = [
  { icon: Clock, label: "30-60 Min Delivery" },
  { icon: Shield, label: "Safe Packaging" },
  { icon: MapPin, label: "Real-Time Tracking" },
  { icon: Zap, label: "Express Available" },
];

export default function DeliverySection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="delivery" className="relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <img src={deliveryImg} alt="Delivery route map" className="h-full w-full object-cover" />
        <div className="absolute inset-0 gradient-hero opacity-85" />
      </div>

      <div ref={ref} className="relative z-10 section-padding">
        <div className="mx-auto max-w-7xl text-center">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="mb-4 inline-block rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-sm font-medium text-white/80"
          >
            Fast & Reliable Delivery
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display text-3xl font-bold text-white md:text-5xl"
          >
            Medicines at Your <span className="text-gradient-gold">Doorstep</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mx-auto mt-4 max-w-2xl text-white/60"
          >
            Order your medicines online and get them delivered safely to your doorstep in record time.
          </motion.p>

          {/* Badge grid */}
          <div className="mx-auto mt-12 grid max-w-3xl gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {badges.map((b, i) => (
              <motion.div
                key={b.label}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
                className="glass-card-dark flex flex-col items-center gap-3 p-6"
              >
                <div className="rounded-xl gradient-emerald p-3">
                  <b.icon className="h-6 w-6 text-white" />
                </div>
                <span className="text-sm font-medium text-white/80">{b.label}</span>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="mt-12 inline-flex items-center gap-3 rounded-2xl bg-gold px-8 py-4 text-base font-bold text-gold-foreground glow-gold"
          >
            <Clock className="h-5 w-5" />
            30–60 Minute Delivery Available
          </motion.div>
        </div>
      </div>
    </section>
  );
}
