import { useInView } from "@/hooks/useInView";
import yachtNight from "@/assets/yacht-night.jpg";
import yachtAerial from "@/assets/yacht-aerial.jpg";

const yachts = [
  {
    name: "The Sovereign",
    length: "65m",
    guests: "12 Guests",
    crew: "18 Crew",
    image: yachtNight,
  },
  {
    name: "Azure Horizon",
    length: "45m",
    guests: "10 Guests",
    crew: "12 Crew",
    image: yachtAerial,
  },
];

const FleetSection = () => {
  const { ref, inView } = useInView();

  return (
    <section id="fleet" className="section-padding gradient-ocean relative overflow-hidden">
      {/* Radial spotlight */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] opacity-5"
        style={{ background: "radial-gradient(circle, hsl(170,75%,56%), transparent 60%)" }} />

      <div ref={ref} className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <p className={`text-sm tracking-[0.3em] uppercase text-primary mb-4 font-body transition-all duration-700 ${inView ? "opacity-100" : "opacity-0"}`}>
            Our Fleet
          </p>
          <h2 className={`font-heading text-4xl md:text-5xl lg:text-6xl font-light text-foreground transition-all duration-700 delay-200 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}>
            Premium <span className="text-gradient-sunset italic font-medium">Vessels</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-10">
          {yachts.map((yacht, i) => (
            <div
              key={yacht.name}
              className={`glass-card overflow-hidden group transition-all duration-700 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
              style={{ transitionDelay: `${400 + i * 200}ms` }}
            >
              <div className="relative h-72 overflow-hidden">
                <img
                  src={yacht.image}
                  alt={yacht.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                  width={1280}
                  height={960}
                />
                <div className="absolute inset-0" style={{
                  background: "linear-gradient(180deg, transparent 50%, hsla(210,80%,4%,0.7) 100%)"
                }} />
              </div>
              <div className="p-8">
                <h3 className="font-heading text-3xl font-medium text-foreground mb-4">{yacht.name}</h3>
                <div className="flex gap-6 text-sm text-muted-foreground font-body">
                  <span className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                    {yacht.length}
                  </span>
                  <span className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-copper" />
                    {yacht.guests}
                  </span>
                  <span className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-seafoam" />
                    {yacht.crew}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FleetSection;
