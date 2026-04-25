import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Play, CheckCircle2 } from "lucide-react";

const overlayBadges = [
  { text: "Fast Bulk Supply", delay: 1.0 },
  { text: "Trusted Trade Network", delay: 1.2 },
  { text: "Nationwide Distribution", delay: 1.4 },
];

const HeroSection = () => {
  const [count1, setCount1] = useState(0);
  const [count2, setCount2] = useState(0);

  useEffect(() => {
    const t1 = setInterval(() => setCount1((c) => (c < 500 ? c + 5 : 500)), 20);
    const t2 = setInterval(() => setCount2((c) => (c < 50 ? c + 1 : 50)), 60);
    return () => { clearInterval(t1); clearInterval(t2); };
  }, []);

  return (
    <section id="home" className="relative min-h-screen overflow-hidden pt-20">
      {/* Video Background */}
      <div className="absolute inset-0 z-0">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover"
          poster=""
        >
          <source src="/hero-video.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-r from-steel/95 via-steel/80 to-steel/50" />
        <div className="absolute inset-0 bg-gradient-to-t from-steel/90 via-transparent to-steel/40" />
      </div>

      <div className="container mx-auto px-4 py-16 md:py-24 lg:py-32 relative z-10">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          {/* Left */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            className="space-y-7"
          >
            <motion.span
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="inline-flex items-center gap-2 gradient-cta text-accent-foreground text-xs font-bold tracking-widest uppercase px-4 py-2 rounded-full"
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              Construction & Trade Supply
            </motion.span>

            <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl leading-[0.92] text-primary-foreground">
              Powering
              <br />
              Construction
              <br />
              <span className="text-gradient-accent">& Trade Supply</span>
              <br />
              Networks
            </h1>

            <p className="text-concrete/80 text-base md:text-lg max-w-lg leading-relaxed">
              We deliver high-quality construction materials to lumber yards, tile showrooms,
              flooring stores, paint suppliers, electrical and plumbing businesses with speed
              and reliability.
            </p>

            <div className="flex flex-wrap gap-4 pt-2">
              <a
                href="#contact"
                className="gradient-cta text-accent-foreground px-8 py-4 rounded-lg font-semibold text-sm flex items-center gap-2 hover:opacity-90 transition-opacity shadow-lg"
              >
                Get a Free Quote <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#services"
                className="border-2 border-concrete/20 text-concrete px-8 py-4 rounded-lg font-semibold text-sm flex items-center gap-2 hover:border-accent hover:text-accent transition-colors backdrop-blur-sm"
              >
                <Play className="w-4 h-4" /> Explore Services
              </a>
            </div>

            {/* Floating badges - mobile visible */}
            <div className="flex flex-wrap gap-2 pt-2">
              {overlayBadges.map((b, i) => (
                <motion.span
                  key={b.text}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: b.delay }}
                  className="inline-flex items-center gap-1.5 bg-steel-light/60 backdrop-blur-sm border border-accent/20 text-concrete text-xs font-medium px-3 py-1.5 rounded-full"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                  {b.text}
                </motion.span>
              ))}
            </div>
          </motion.div>

          {/* Right — Stats Cards */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="hidden lg:grid grid-cols-2 gap-4"
          >
            {[
              { num: `${count1}+`, label: "Projects Delivered", sub: "Across all sectors" },
              { num: `${count2}+`, label: "Trade Partners", sub: "Nationwide network" },
              { num: "24/7", label: "Logistics Support", sub: "Round the clock" },
              { num: "99%", label: "On-Time Delivery", sub: "Reliability guaranteed" },
            ].map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 + i * 0.15 }}
                className="bg-steel-light/40 backdrop-blur-md border border-accent/10 rounded-xl p-6 hover:border-accent/30 transition-colors"
              >
                <p className="font-display text-3xl md:text-4xl text-accent">{s.num}</p>
                <p className="text-primary-foreground font-medium text-sm mt-2">{s.label}</p>
                <p className="text-concrete/50 text-xs mt-1">{s.sub}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Mobile Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-12 lg:hidden"
        >
          {[
            { num: `${count1}+`, label: "Projects" },
            { num: `${count2}+`, label: "Partners" },
            { num: "24/7", label: "Support" },
            { num: "99%", label: "On-Time" },
          ].map((s) => (
            <div key={s.label} className="bg-steel-light/40 backdrop-blur-md border border-accent/10 rounded-lg p-4 text-center">
              <p className="font-display text-2xl text-accent">{s.num}</p>
              <p className="text-concrete/60 text-xs mt-1">{s.label}</p>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-background to-transparent z-10" />
    </section>
  );
};

export default HeroSection;
