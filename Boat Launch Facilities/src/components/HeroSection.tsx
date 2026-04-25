import heroImage from "@/assets/hero-yacht.jpg";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Luxury yacht sailing at sunset on the open ocean"
          className="w-full h-full object-cover"
          width={1920}
          height={1080}
        />
      </div>

      {/* Layered gradient overlays */}
      <div
        className="absolute inset-0"
        style={{
          background: "linear-gradient(180deg, hsla(210,65%,9%,0.5) 0%, hsla(210,60%,14%,0.3) 40%, hsla(210,80%,4%,0.7) 100%)",
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          background: "radial-gradient(ellipse at 20% 20%, hsla(170,75%,56%,0.08) 0%, transparent 60%)",
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          background: "radial-gradient(ellipse at 80% 80%, hsla(30,65%,47%,0.1) 0%, transparent 60%)",
        }}
      />

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        <p className="text-sm tracking-[0.3em] uppercase text-primary mb-6 animate-fade-up font-body">
          Luxury Marine Experiences
        </p>
        <h1 className="font-heading text-5xl md:text-7xl lg:text-8xl font-light leading-[0.95] mb-6 animate-fade-up-delay-1 text-foreground">
          Sail Beyond
          <br />
          <span className="text-gradient-sunset font-medium italic">the Ordinary</span>
        </h1>
        <p className="font-body text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 animate-fade-up-delay-2 leading-relaxed">
          Experience luxury, freedom, and precision on the open sea.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-up-delay-3">
          <a href="#experiences" className="btn-hero">
            Explore Experiences
          </a>
          <a href="#cta" className="btn-outline-hero">
            Book Your Journey
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-float">
        <div className="w-px h-16 bg-gradient-to-b from-primary/50 to-transparent" />
      </div>
    </section>
  );
};

export default HeroSection;
