import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { AlertTriangle, Clock, SearchX, ShieldOff } from "lucide-react";

const problems = [
  { icon: SearchX, title: "Hard to Find Quality Gear", desc: "Spending hours searching for reliable marine products across dozens of stores with no guarantee of quality." },
  { icon: Clock, title: "Wasted Time & Effort", desc: "Driving to multiple shops, comparing prices manually, and still ending up with subpar equipment." },
  { icon: ShieldOff, title: "Unreliable Products", desc: "Purchasing gear that fails when you need it most — out on the water where safety is everything." },
  { icon: AlertTriangle, title: "No Expert Guidance", desc: "Making expensive buying decisions without professional advice tailored to your vessel and needs." },
];

const ProblemSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="relative py-24 md:py-32 bg-ocean-midnight overflow-hidden" ref={ref}>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,hsla(0,80%,50%,0.04),transparent_60%)]" />
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-copper/20 to-transparent" />

      <div className="container mx-auto px-6 md:px-16 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-copper font-sans text-sm tracking-[0.3em] uppercase mb-3">The Problem</p>
          <h2 className="font-serif text-3xl md:text-5xl font-bold text-foreground mb-4">
            We Know the <span className="text-gradient-aqua-copper">Struggle</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Life on the water should be effortless — but finding the right gear shouldn't feel like navigating a storm.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {problems.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.12 }}
              className="glass-card p-6 flex items-start gap-4 group hover:border-copper/30 transition-all duration-500"
            >
              <div className="p-3 rounded-xl bg-copper/10 shrink-0 group-hover:bg-copper/20 transition-colors">
                <item.icon className="h-6 w-6 text-copper" />
              </div>
              <div>
                <h3 className="font-serif text-lg font-semibold text-foreground mb-1">{item.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProblemSection;
