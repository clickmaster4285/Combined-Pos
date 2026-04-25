import { useEffect, useRef, useState } from "react";
import fishTuna from "@/assets/fish-tuna.jpg";
import fishMarlin from "@/assets/fish-marlin.jpg";
import fishSnapper from "@/assets/fish-snapper.jpg";

const catches = [
  {
    name: "Yellowfin Tuna",
    weight: "Up to 400 lbs",
    season: "Year-round",
    image: fishTuna,
    description: "The most sought-after game fish. Explosive fights and incredible speed.",
  },
  {
    name: "Blue Marlin",
    weight: "Up to 1,000 lbs",
    season: "May – October",
    image: fishMarlin,
    description: "The king of sport fishing. A once-in-a-lifetime battle of endurance.",
  },
  {
    name: "Red Snapper",
    weight: "Up to 50 lbs",
    season: "June – August",
    image: fishSnapper,
    description: "Delicious and feisty. Perfect for anglers who love the reef action.",
  },
];

const TargetCatch = () => {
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
    <section id="catch" className="relative py-24 px-6 overflow-hidden" ref={ref}>
      <div className="absolute inset-0 bg-background" />
      <div className="absolute inset-0 gradient-warmth opacity-50" />

      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-primary font-body font-semibold tracking-widest uppercase text-sm mb-3">Target Catch</p>
          <h2 className="font-display text-4xl md:text-5xl font-bold">
            Trophy <span className="text-gradient-flame">Species</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {catches.map((fish, i) => (
            <div
              key={fish.name}
              className={`group relative rounded-lg overflow-hidden ${visible ? "animate-scale-in" : "opacity-0"}`}
              style={{ animationDelay: `${i * 0.2}s` }}
            >
              <div className="relative h-96 overflow-hidden">
                <img
                  src={fish.image}
                  alt={fish.name}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
                <div className="absolute inset-0 gradient-sunrise opacity-0 group-hover:opacity-30 transition-opacity duration-500" />
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <h3 className="font-display text-2xl font-bold mb-1">{fish.name}</h3>
                <div className="flex gap-4 text-primary font-body text-sm font-semibold mb-2">
                  <span>{fish.weight}</span>
                  <span>·</span>
                  <span>{fish.season}</span>
                </div>
                <p className="text-foreground/60 font-body text-sm">{fish.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TargetCatch;
