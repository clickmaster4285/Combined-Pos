import { useEffect, useRef, useState } from "react";
import action1 from "@/assets/gallery-action1.jpg";
import action2 from "@/assets/gallery-action2.jpg";
import action3 from "@/assets/gallery-action3.jpg";
import action4 from "@/assets/gallery-action4.jpg";

const images = [
  { src: action1, alt: "Reel action at sunset", span: "md:col-span-2 md:row-span-2" },
  { src: action2, alt: "Trophy catch moment", span: "" },
  { src: action3, alt: "Casting at golden hour", span: "" },
  { src: action4, alt: "Charter boat on open ocean", span: "md:col-span-2" },
];

const ActionGallery = () => {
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
    <section id="gallery" className="relative py-24 px-6" ref={ref}>
      <div className="absolute inset-0 gradient-base" />

      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-primary font-body font-semibold tracking-widest uppercase text-sm mb-3">Action Gallery</p>
          <h2 className="font-display text-4xl md:text-5xl font-bold">
            Moments of <span className="text-gradient-flame">Glory</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {images.map((img, i) => (
            <div
              key={img.alt}
              className={`group relative overflow-hidden rounded-lg ${img.span} ${visible ? "animate-fade-up" : "opacity-0"}`}
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <img
                src={img.src}
                alt={img.alt}
                loading="lazy"
                className="w-full h-full object-cover min-h-[200px] transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-background/20 group-hover:bg-background/0 transition-colors duration-300" />
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-t from-primary/20 to-transparent" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ActionGallery;
