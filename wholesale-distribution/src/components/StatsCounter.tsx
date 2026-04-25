import { useEffect, useRef, useState } from "react";

const stats = [
  { value: 500, suffix: "+", label: "Active Clients", prefix: "" },
  { value: 12, suffix: "K+", label: "Monthly Deliveries", prefix: "" },
  { value: 99, suffix: "%", label: "On-Time Delivery", prefix: "" },
  { value: 50, suffix: "+", label: "Coverage Areas", prefix: "" },
  { value: 200, suffix: "+", label: "Fleet Vehicles", prefix: "" },
  { value: 20, suffix: "+", label: "Years Experience", prefix: "" },
];

const useCountUp = (end: number, duration = 2000, start = false) => {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!start) return;
    let startTime: number;
    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      setCount(Math.floor(progress * end));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [start, end, duration]);
  return count;
};

const StatItem = ({ value, suffix, label, prefix, inView }: { value: number; suffix: string; label: string; prefix: string; inView: boolean }) => {
  const count = useCountUp(value, 2000, inView);
  return (
    <div className="text-center p-6">
      <div className="text-4xl md:text-5xl font-serif font-bold text-accent mb-2">
        {prefix}{count}{suffix}
      </div>
      <div className="text-muted-foreground text-sm font-medium uppercase tracking-wider">{label}</div>
    </div>
  );
};

const StatsCounter = () => {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setInView(true); },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={ref} className="py-16 bg-card border-y border-border">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {stats.map((s) => (
            <StatItem key={s.label} {...s} inView={inView} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsCounter;
