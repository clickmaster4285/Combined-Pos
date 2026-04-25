import { motion } from "framer-motion";
import { useEffect, useState, useRef } from "react";
import { Utensils, Users, HandHeart, Gift } from "lucide-react";

const stats = [
  { icon: Utensils, value: 50000, suffix: "+", label: "Meals Distributed" },
  { icon: Users, value: 12000, suffix: "+", label: "Families Supported" },
  { icon: HandHeart, value: 5000, suffix: "+", label: "Volunteers Engaged" },
  { icon: Gift, value: 85000, suffix: "+", label: "Donations Processed" },
];

const Counter = ({ target, suffix }: { target: number; suffix: string }) => {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const duration = 2000;
          const start = Date.now();
          const animate = () => {
            const elapsed = Date.now() - start;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setCount(Math.floor(eased * target));
            if (progress < 1) requestAnimationFrame(animate);
          };
          animate();
        }
      },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target]);

  return (
    <div ref={ref} className="font-display text-4xl md:text-5xl font-bold text-primary-foreground">
      {count.toLocaleString()}{suffix}
    </div>
  );
};

const ImpactSection = () => (
  <section id="impact" className="py-20 lg:py-28 gradient-cta">
    <div className="container mx-auto px-4 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center max-w-2xl mx-auto mb-16"
      >
        <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-primary-foreground">
          Our Impact in the Community
        </h2>
        <p className="font-body text-lg text-primary-foreground/80 mt-4">
          Every number represents a life touched, a family supported, and a community strengthened.
        </p>
      </motion.div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="text-center"
          >
            <div className="w-16 h-16 rounded-full bg-primary-foreground/15 flex items-center justify-center mx-auto mb-4">
              <s.icon className="w-8 h-8 text-primary-foreground" />
            </div>
            <Counter target={s.value} suffix={s.suffix} />
            <p className="font-body text-sm text-primary-foreground/80 mt-2">{s.label}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default ImpactSection;
