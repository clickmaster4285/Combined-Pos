import { motion } from "framer-motion";
import { ShoppingCart, MapPin, Heart, Pill, Cross, Activity } from "lucide-react";
import heroImg from "@/assets/hero-pharmacy.jpg";

function FloatingIcon({ icon: Icon, className, delay }: { icon: typeof Heart; className: string; delay: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: 0.15, scale: 1 }}
      transition={{ delay, duration: 1 }}
      className={`absolute ${className}`}
    >
      <div className="animate-float">
        <Icon className="h-10 w-10 text-white md:h-14 md:w-14" />
      </div>
    </motion.div>
  );
}

export default function HeroSection() {
  return (
    <section id="home" className="relative flex min-h-screen items-center overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <img src={heroImg} alt="Modern pharmacy interior" className="h-full w-full object-cover" />
        <div className="absolute inset-0 gradient-hero opacity-90" />
      </div>

      {/* Floating icons */}
      <FloatingIcon icon={Cross} className="top-[20%] left-[10%]" delay={1} />
      <FloatingIcon icon={Pill} className="top-[30%] right-[8%]" delay={1.4} />
      <FloatingIcon icon={Activity} className="bottom-[25%] left-[15%]" delay={1.8} />
      <FloatingIcon icon={Heart} className="bottom-[20%] right-[12%]" delay={2.2} />

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-7xl px-4 py-32 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-6 inline-flex items-center gap-2 rounded-full border border-glass-border bg-glass px-4 py-2 text-sm text-white/80"
        >
          <span className="h-2 w-2 rounded-full bg-gold animate-pulse-glow" />
          Trusted by 50,000+ Patients
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="font-display text-4xl font-bold leading-tight text-white sm:text-5xl md:text-6xl lg:text-7xl"
        >
          Your Health, Our Priority
          <br />
          <span className="text-gradient-gold">Trusted Pharmacy Care</span>
          <br />
          Anytime
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-6 max-w-xl text-lg text-white/70 md:text-xl"
        >
          Get genuine medicines, fast delivery, and expert pharmacist support 24/7.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-10 flex flex-wrap gap-4"
        >
          <a
            href="#products"
            className="inline-flex items-center gap-2 rounded-2xl bg-gold px-8 py-4 text-base font-semibold text-gold-foreground shadow-lg transition hover:opacity-90 glow-gold"
          >
            <ShoppingCart className="h-5 w-5" /> Order Medicine Now
          </a>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-2xl border border-white/20 bg-white/10 px-8 py-4 text-base font-semibold text-white backdrop-blur transition hover:bg-white/20"
          >
            <MapPin className="h-5 w-5" /> Find Nearest Pharmacy
          </a>
        </motion.div>

        {/* Trust badges */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.2 }}
          className="mt-16 flex flex-wrap gap-8 text-sm text-white/50"
        >
          {["Licensed & Certified", "24/7 Support", "Fast Delivery", "Genuine Medicines"].map((t) => (
            <span key={t} className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-teal" />
              {t}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
