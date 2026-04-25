import { useInView } from "@/hooks/useInView";
import destinationMaldives from "@/assets/destination-maldives.jpg";
import destinationMediterranean from "@/assets/destination-mediterranean.jpg";
import destinationSunset from "@/assets/destination-sunset.jpg";

const destinations = [
  {
    name: "The Maldives",
    description: "Crystal-clear lagoons and pristine coral reefs",
    image: destinationMaldives,
  },
  {
    name: "Mediterranean Coast",
    description: "Ancient cliffs, hidden coves, and azure waters",
    image: destinationMediterranean,
  },
  {
    name: "Caribbean Islands",
    description: "Tropical paradise with endless golden sunsets",
    image: destinationSunset,
  },
];

const DestinationsSection = () => {
  const { ref, inView } = useInView();

  return (
    <section id="destinations" className="section-padding gradient-ocean-deep relative overflow-hidden">
      <div ref={ref} className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <p className={`text-sm tracking-[0.3em] uppercase text-primary mb-4 font-body transition-all duration-700 ${inView ? "opacity-100" : "opacity-0"}`}>
            Explore the World
          </p>
          <h2 className={`font-heading text-4xl md:text-5xl lg:text-6xl font-light text-foreground transition-all duration-700 delay-200 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}>
            Exotic <span className="text-gradient-aqua italic font-medium">Destinations</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {destinations.map((dest, i) => (
            <div
              key={dest.name}
              className={`group relative rounded-2xl overflow-hidden h-[450px] transition-all duration-700 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
              style={{ transitionDelay: `${300 + i * 200}ms` }}
            >
              <img
                src={dest.image}
                alt={dest.name}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                loading="lazy"
                width={1280}
                height={960}
              />
              <div className="absolute inset-0" style={{
                background: "linear-gradient(180deg, transparent 30%, hsla(210,80%,4%,0.85) 100%)"
              }} />
              <div className="absolute inset-0 border border-primary/0 group-hover:border-primary/20 rounded-2xl transition-all duration-500" />
              <div className="absolute bottom-0 left-0 right-0 p-8">
                <h3 className="font-heading text-3xl font-medium text-foreground mb-2">{dest.name}</h3>
                <p className="text-muted-foreground text-sm font-body">{dest.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DestinationsSection;
