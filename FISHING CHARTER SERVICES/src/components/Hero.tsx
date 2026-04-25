import heroImage from "@/assets/hero-fishing.jpg";
import heroVideoAsset from "@/assets/hero-video.mp4.asset.json";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background video */}
      <div className="absolute inset-0">
        <video
          autoPlay
          muted
          loop
          playsInline
          poster={heroImage}
          className="w-full h-full object-cover"
        >
          <source src={heroVideoAsset.url} type="video/mp4" />
        </video>
        {/* Layered gradients */}
        <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/30 to-background" />
        <div className="absolute inset-0 gradient-sunrise" />
        <div className="absolute inset-0 gradient-warmth" />
      </div>

      {/* Navigation */}
      <nav className="absolute top-0 left-0 right-0 z-20 flex items-center justify-between px-6 md:px-12 py-6">
        <div className="font-display text-2xl font-bold tracking-wider">
          <span className="text-gradient-flame">DEEPCAST</span>
          <span className="text-foreground ml-2 font-light text-lg">CHARTERS</span>
        </div>
        <div className="hidden md:flex items-center gap-8 font-body text-sm tracking-wide">
          <a href="#charters" className="text-foreground/70 hover:text-primary transition-colors">Charters</a>
          <a href="#catch" className="text-foreground/70 hover:text-primary transition-colors">Target Catch</a>
          <a href="#gallery" className="text-foreground/70 hover:text-primary transition-colors">Gallery</a>
          <a href="#booking" className="gradient-flame text-primary-foreground px-5 py-2 rounded font-semibold hover:shadow-glow transition-shadow">
            Book Now
          </a>
        </div>
      </nav>

      {/* Hero Content */}
      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
        <h1 className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black leading-tight mb-6 opacity-0 animate-fade-up">
          Own the Ocean.{" "}
          <span className="text-gradient-flame">Feel the Hunt.</span>
        </h1>
        <p className="font-body text-lg md:text-xl text-foreground/70 max-w-2xl mx-auto mb-10 opacity-0 animate-fade-up animate-delay-200">
          Elite fishing charters crafted for thrill, precision, and unforgettable catches.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center opacity-0 animate-fade-up animate-delay-400">
          <a
            href="#booking"
            className="gradient-flame text-primary-foreground px-8 py-4 rounded font-body font-bold text-lg tracking-wide shadow-glow hover:scale-105 transition-transform"
          >
            Book Your Trip
          </a>
          <a
            href="#charters"
            className="border border-primary/40 text-foreground px-8 py-4 rounded font-body font-semibold text-lg hover:border-primary hover:shadow-glow transition-all"
          >
            Explore Charters
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-float">
        <div className="w-6 h-10 border-2 border-foreground/30 rounded-full flex justify-center pt-2">
          <div className="w-1.5 h-3 bg-primary rounded-full animate-glow-pulse" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
