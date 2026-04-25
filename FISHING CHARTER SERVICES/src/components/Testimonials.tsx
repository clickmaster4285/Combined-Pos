import { useEffect, useRef, useState } from "react";
import { Star } from "lucide-react";

const reviews = [
  {
    name: "Marcus Holloway",
    role: "Sport Fishing Enthusiast",
    text: "DeepCast completely changed how I shop for marine gear. The quality is unmatched and the team knows their stuff inside and out.",
    rating: 5,
  },
  {
    name: "Sarah Chen",
    role: "Yacht Owner",
    text: "From navigation tools to safety equipment — everything I've ordered has been premium. Fast shipping too. Highly recommend.",
    rating: 5,
  },
  {
    name: "James Okafor",
    role: "Charter Captain",
    text: "We outfit our entire fleet through DeepCast. Best prices on professional-grade gear, period. Customer support is world class.",
    rating: 5,
  },
];

const Testimonials = () => {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true); }, { threshold: 0.1 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section className="relative py-24 px-6 overflow-hidden" ref={ref}>
      <div className="absolute inset-0 bg-background" />
      <div className="absolute inset-0 gradient-sunrise opacity-20" />
      <div className="absolute inset-0 gradient-warmth opacity-30" />

      <div className="relative z-10 max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-primary font-body font-semibold tracking-widest uppercase text-sm mb-3">Testimonials</p>
          <h2 className="font-display text-4xl md:text-5xl font-bold">
            What Our Clients <span className="text-gradient-flame">Say</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviews.map((r, i) => (
            <div
              key={r.name}
              className={`bg-foreground/[0.03] backdrop-blur-md border border-foreground/10 rounded-xl p-7 hover:border-primary/30 hover:shadow-glow transition-all duration-300 ${visible ? "animate-fade-up" : "opacity-0"}`}
              style={{ animationDelay: `${i * 0.15}s` }}
            >
              <div className="flex gap-1 mb-4">
                {Array.from({ length: r.rating }).map((_, j) => (
                  <Star key={j} className="w-4 h-4 fill-primary text-primary" />
                ))}
              </div>
              <p className="text-foreground/70 font-body text-sm leading-relaxed mb-6 italic">
                "{r.text}"
              </p>
              <div>
                <p className="font-display text-sm font-bold">{r.name}</p>
                <p className="text-muted-foreground font-body text-xs">{r.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
