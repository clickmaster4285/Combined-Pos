import { useEffect, useRef, useState } from "react";
import { Search, ShoppingCart, CreditCard, Truck } from "lucide-react";

const steps = [
  { icon: Search, title: "Browse Premium Gear", desc: "Explore our curated collections of top-tier marine equipment and accessories." },
  { icon: ShoppingCart, title: "Select Products", desc: "Add your favorites to cart. Compare options and find the perfect fit." },
  { icon: CreditCard, title: "Easy Checkout", desc: "Secure payment. Multiple options. Fast and frictionless." },
  { icon: Truck, title: "Fast Delivery", desc: "Shipped with care. Track your order from warehouse to doorstep." },
];

const ShoppingFlow = () => {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true); }, { threshold: 0.15 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section className="relative py-24 px-6 overflow-hidden" ref={ref}>
      <div className="absolute inset-0 gradient-base" />
      <div className="absolute inset-0 gradient-sunrise opacity-20" />

      <div className="relative z-10 max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-primary font-body font-semibold tracking-widest uppercase text-sm mb-3">How It Works</p>
          <h2 className="font-display text-4xl md:text-5xl font-bold">
            Your Shopping <span className="text-gradient-flame">Journey</span>
          </h2>
        </div>

        <div className="relative">
          {/* Wave connector line */}
          <div className="hidden md:block absolute top-12 left-[10%] right-[10%] h-0.5">
            <svg viewBox="0 0 800 30" fill="none" className="w-full h-8" preserveAspectRatio="none">
              <path
                d="M0 15 Q100 0 200 15 Q300 30 400 15 Q500 0 600 15 Q700 30 800 15"
                stroke="hsl(24 100% 50% / 0.3)"
                strokeWidth="2"
                strokeDasharray="6 4"
              />
            </svg>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {steps.map((step, i) => (
              <div
                key={step.title}
                className={`relative text-center ${visible ? "animate-fade-up" : "opacity-0"}`}
                style={{ animationDelay: `${i * 0.2}s` }}
              >
                <div className="w-16 h-16 rounded-2xl gradient-flame flex items-center justify-center mx-auto mb-5 shadow-glow relative z-10">
                  <step.icon className="w-7 h-7 text-primary-foreground" />
                </div>
                <span className="absolute top-0 right-1/2 translate-x-1/2 -translate-y-2 text-primary/30 font-display text-4xl font-black">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="font-display text-lg font-bold mb-2">{step.title}</h3>
                <p className="text-muted-foreground font-body text-sm leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ShoppingFlow;
