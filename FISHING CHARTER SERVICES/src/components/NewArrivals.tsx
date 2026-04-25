import { useEffect, useRef, useState } from "react";
import { Sparkles } from "lucide-react";
import productRod from "@/assets/product-rod.jpg";
import productReel from "@/assets/product-reel.jpg";
import productLures from "@/assets/product-lures.jpg";
import productVest from "@/assets/product-vest.jpg";
import productGps from "@/assets/product-gps.jpg";
import productJacket from "@/assets/product-jacket.jpg";

const arrivals = [
  { name: "Carbon Fiber Rod Pro X", category: "Rods", price: "$389", tag: "NEW", image: productRod },
  { name: "Titanium Deep Sea Reel", category: "Reels", price: "$529", tag: "NEW", image: productReel },
  { name: "Ocean Predator Lure Set", category: "Lures", price: "$79", tag: "HOT", image: productLures },
  { name: "StormGuard Life Vest", category: "Safety", price: "$199", tag: "NEW", image: productVest },
  { name: "Marine GPS Navigator V3", category: "Electronics", price: "$1,249", tag: "NEW", image: productGps },
  { name: "UV Shield Fishing Jacket", category: "Apparel", price: "$149", tag: "HOT", image: productJacket },
];

const NewArrivals = () => {
  const [visible, setVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true); }, { threshold: 0.1 });
    if (sectionRef.current) obs.observe(sectionRef.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section className="relative py-24 px-6 overflow-hidden" ref={sectionRef}>
      <div className="absolute inset-0 bg-background" />
      <div className="absolute inset-0 gradient-warmth opacity-30" />

      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-12">
          <div>
            <p className="text-primary font-body font-semibold tracking-widest uppercase text-sm mb-2 flex items-center gap-2">
              <Sparkles className="w-4 h-4" /> Just Landed
            </p>
            <h2 className="font-display text-4xl md:text-5xl font-bold">
              New <span className="text-gradient-flame">Arrivals</span>
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {arrivals.map((item, i) => (
            <div
              key={item.name}
              className={`group relative bg-foreground/[0.03] backdrop-blur-md border border-foreground/10 rounded-xl p-5 hover:border-primary/40 hover:shadow-glow transition-all duration-300 hover:-translate-y-1 ${visible ? "animate-fade-up" : "opacity-0"}`}
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              {/* Shimmer overlay */}
              <div className="absolute inset-0 rounded-xl overflow-hidden pointer-events-none">
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{
                    background: "linear-gradient(105deg, transparent 40%, hsl(24 100% 50% / 0.06) 45%, hsl(45 100% 50% / 0.08) 50%, transparent 55%)",
                    backgroundSize: "200% 100%",
                    animation: "shimmer 3s linear infinite",
                  }}
                />
              </div>

              <div className="relative z-10">
                <div className="flex justify-between items-start mb-4">
                  <span className="text-[10px] font-body font-bold tracking-widest uppercase px-2 py-0.5 rounded bg-primary/20 text-primary">
                    {item.tag}
                  </span>
                  <span className="font-display text-lg font-bold text-foreground">{item.price}</span>
                </div>
                <div className="w-full h-48 rounded-lg overflow-hidden mb-4">
                  <img
                    src={item.image}
                    alt={item.name}
                    loading="lazy"
                    width={512}
                    height={512}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <p className="text-muted-foreground/60 font-body text-xs uppercase tracking-wider mb-1">{item.category}</p>
                <h3 className="font-display text-base font-bold">{item.name}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default NewArrivals;
