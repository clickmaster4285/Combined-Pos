import { useEffect, useRef, useState } from "react";

const StoreExperience = ({ image }: { image: string }) => {
  const [offset, setOffset] = useState(0);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!ref.current) return;
      const rect = ref.current.getBoundingClientRect();
      const progress = 1 - rect.top / window.innerHeight;
      setOffset(progress * 60);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section ref={ref} className="relative h-[70vh] min-h-[500px] overflow-hidden">
      <div
        className="absolute inset-0 w-full h-[130%]"
        style={{ transform: `translateY(${-offset}px)` }}
      >
        <img
          src={image}
          alt="Premium marine store experience"
          loading="lazy"
          className="w-full h-full object-cover"
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-background/30" />
      <div className="absolute inset-0 gradient-sunrise opacity-30" />

      <div className="relative z-10 h-full flex items-end pb-16 px-6">
        <div className="max-w-3xl">
          <p className="text-primary font-body font-semibold tracking-widest uppercase text-sm mb-3">The Experience</p>
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-4">
            Step Into the <span className="text-gradient-flame">Marina</span>
          </h2>
          <p className="text-foreground/60 font-body text-lg max-w-xl">
            Visit our flagship store — where premium gear meets the ocean atmosphere. Touch, test, and discover the finest marine equipment.
          </p>
        </div>
      </div>
    </section>
  );
};

export default StoreExperience;
