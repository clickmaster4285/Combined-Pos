import { Anchor, Ship, Compass, Crown } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const packages = [
  {
    icon: Anchor,
    title: "Half-Day Fishing",
    duration: "4 Hours",
    price: "From $450",
    description: "Perfect introduction to offshore fishing. Ideal for families and first-timers.",
    features: ["Inshore waters", "All gear included", "Up to 4 guests"],
  },
  {
    icon: Ship,
    title: "Full-Day Expedition",
    duration: "8 Hours",
    price: "From $850",
    description: "Deep water adventure targeting trophy-class catches in prime fishing grounds.",
    features: ["Offshore deep water", "Lunch & drinks", "Up to 6 guests"],
  },
  {
    icon: Compass,
    title: "Deep Sea Hunt",
    duration: "12 Hours",
    price: "From $1,400",
    description: "The ultimate pursuit. Venture far offshore for marlin, tuna, and more.",
    features: ["Open ocean", "Premium tackle", "Up to 6 guests"],
  },
  {
    icon: Crown,
    title: "Private Charter",
    duration: "Custom",
    price: "From $2,200",
    description: "Your ocean, your rules. Fully customized luxury fishing experience.",
    features: ["Any destination", "Chef on board", "Unlimited guests"],
  },
];

const CharterPackages = () => {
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
    <section id="charters" className="relative py-24 px-6" ref={ref}>
      <div className="absolute inset-0 gradient-base" />
      <div className="absolute inset-0 gradient-sunrise opacity-40" />

      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-primary font-body font-semibold tracking-widest uppercase text-sm mb-3">Our Charters</p>
          <h2 className="font-display text-4xl md:text-5xl font-bold">
            Choose Your <span className="text-gradient-flame">Adventure</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {packages.map((pkg, i) => (
            <div
              key={pkg.title}
              className={`group relative bg-card border border-border rounded-lg p-6 hover:border-primary/50 hover:shadow-glow transition-all duration-300 hover:-translate-y-2 ${visible ? "animate-fade-up" : "opacity-0"}`}
              style={{ animationDelay: `${i * 0.15}s` }}
            >
              <div className="w-12 h-12 rounded gradient-flame flex items-center justify-center mb-4">
                <pkg.icon className="w-6 h-6 text-primary-foreground" />
              </div>
              <h3 className="font-display text-xl font-bold mb-1">{pkg.title}</h3>
              <p className="text-primary font-body font-semibold text-sm mb-3">{pkg.duration} · {pkg.price}</p>
              <p className="text-muted-foreground font-body text-sm mb-4">{pkg.description}</p>
              <ul className="space-y-2 mb-6">
                {pkg.features.map((f) => (
                  <li key={f} className="text-foreground/70 font-body text-sm flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                    {f}
                  </li>
                ))}
              </ul>
              <a
                href="#booking"
                className="block text-center gradient-flame text-primary-foreground py-2.5 rounded font-body font-semibold text-sm hover:shadow-glow transition-shadow"
              >
                Book Now
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CharterPackages;
