import { Users, Wrench, MapPin, Shield } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const reasons = [
  { icon: Users, title: "Expert Crew", desc: "Decades of combined experience. Our captains know every current and every hotspot." },
  { icon: Wrench, title: "Premium Gear", desc: "Top-of-the-line rods, reels, and tackle — maintained to perfection for every trip." },
  { icon: MapPin, title: "Best Fishing Zones", desc: "We fish where others can't. Exclusive access to the most productive waters." },
  { icon: Shield, title: "Safety-First", desc: "Coast Guard certified vessels. Full safety equipment. Your adventure, zero risk." },
];

const WhyChooseUs = () => {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="relative py-24 px-6" ref={ref}>
      <div className="absolute inset-0 bg-background" />
      <div className="absolute inset-0 gradient-sunrise opacity-20" />

      <div className="relative z-10 max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-primary font-body font-semibold tracking-widest uppercase text-sm mb-3">Why DeepCast</p>
          <h2 className="font-display text-4xl md:text-5xl font-bold">
            Built for <span className="text-gradient-flame">Serious Anglers</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {reasons.map((r, i) => (
            <div
              key={r.title}
              className={`text-center ${visible ? "animate-fade-up" : "opacity-0"}`}
              style={{ animationDelay: `${i * 0.15}s` }}
            >
              <div className="w-16 h-16 rounded-full gradient-flame flex items-center justify-center mx-auto mb-5 shadow-glow">
                <r.icon className="w-7 h-7 text-primary-foreground" />
              </div>
              <h3 className="font-display text-xl font-bold mb-2">{r.title}</h3>
              <p className="text-muted-foreground font-body text-sm leading-relaxed">{r.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
