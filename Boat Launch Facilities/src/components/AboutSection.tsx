import { useInView } from "@/hooks/useInView";
import yachtInterior from "@/assets/yacht-interior.jpg";

const AboutSection = () => {
  const { ref, inView } = useInView();

  return (
    <section id="about" className="section-padding gradient-ocean-deep relative overflow-hidden">
      {/* Aqua glow */}
      <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full opacity-10"
        style={{ background: "radial-gradient(circle, hsl(170,75%,56%), transparent 70%)" }} />

      <div ref={ref} className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
        <div className={`transition-all duration-1000 ${inView ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10"}`}>
          <p className="text-sm tracking-[0.3em] uppercase text-primary mb-4 font-body">Our Story</p>
          <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl font-light mb-8 text-foreground leading-tight">
            Crafted for Those Who
            <br />
            <span className="text-gradient-aqua italic font-medium">Seek the Sea</span>
          </h2>
          <p className="text-muted-foreground leading-relaxed mb-6 font-body">
            For over two decades, we've been curating extraordinary maritime experiences 
            that redefine luxury on the water. Every journey is meticulously designed — 
            from hand-selected routes along the world's most breathtaking coastlines to 
            the finest onboard amenities.
          </p>
          <p className="text-muted-foreground leading-relaxed font-body">
            Our passion is the ocean. Our commitment is to you. Whether it's a sunset 
            cruise along the Amalfi Coast or a private charter through the Maldives, 
            we transform every voyage into an unforgettable memory.
          </p>
        </div>

        <div className={`relative transition-all duration-1000 delay-300 ${inView ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"}`}>
          <div className="glass-card p-2 rounded-2xl overflow-hidden glow-aqua">
            <img
              src={yachtInterior}
              alt="Luxurious yacht interior with premium amenities"
              className="w-full h-[400px] md:h-[500px] object-cover rounded-xl"
              loading="lazy"
              width={1280}
              height={960}
            />
          </div>
          {/* Floating accent */}
          <div className="absolute -bottom-4 -left-4 w-24 h-24 rounded-full border border-primary/20 animate-float" />
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
