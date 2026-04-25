import heroVideo from "@/assets/hero-video.mp4.asset.json";

const Hero = () => (
  <section id="home" className="gradient-hero relative min-h-screen flex items-center overflow-hidden">
    {/* Video background */}
    <div className="absolute inset-0 z-0">
      <video
        autoPlay
        muted
        loop
        playsInline
        className="w-full h-full object-cover"
        poster=""
        onError={() => console.log("Video failed to load")}
      >
        <source src="/hero-video.mp4" type="video/mp4" />
      </video>
    </div>

    {/* Dark overlay gradient */}
    <div className="absolute inset-0 bg-gradient-to-r from-primary/95 via-primary/75 to-primary/40 z-10" />
    <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-primary/30 z-10" />

    {/* Animated grain texture */}
    <div className="absolute inset-0 z-10 opacity-[0.03]" style={{
      backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.5'/%3E%3C/svg%3E")`,
    }} />

    <div className="container mx-auto px-4 relative z-20">
      <div className="grid lg:grid-cols-2 gap-12 items-center pt-24 lg:pt-0">
        <div className="space-y-8">
          <div className="inline-flex items-center gap-2 bg-accent/10 border border-accent/30 rounded-full px-4 py-1.5 text-accent text-sm font-medium animate-fade-up">
            Trusted Distribution Partner
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-7xl font-serif font-bold text-secondary leading-[1.1] animate-fade-up animate-fade-up-delay-1">
            Powering Large-Scale{" "}
            <span className="text-gradient-gold">Wholesale & Distribution</span>
          </h1>
          <p className="text-secondary/70 text-lg md:text-xl max-w-xl leading-relaxed animate-fade-up animate-fade-up-delay-2">
            We supply wholesale clubs, cash & carry stores, and restaurant
            businesses with reliable bulk distribution, fast logistics, and
            trusted supply chain solutions.
          </p>
          <div className="flex flex-wrap gap-4 animate-fade-up animate-fade-up-delay-3">
            <a href="#contact" className="gradient-cta inline-flex items-center gap-2 px-8 py-4 rounded-lg text-primary font-semibold text-lg transition-all hover:shadow-lg hover:shadow-accent/20">
              Request Quote
            </a>
            <a href="#services" className="inline-flex items-center gap-2 px-8 py-4 rounded-lg border-2 border-accent/40 text-secondary font-semibold hover:bg-accent/10 transition-all">
              View Services
            </a>
          </div>

          {/* Stats bar */}
          <div className="flex flex-wrap gap-8 pt-6 animate-fade-up animate-fade-up-delay-4">
            {[
              { val: "500+", label: "Clients Served" },
              { val: "12K+", label: "Deliveries/Month" },
              { val: "99%", label: "On-Time Rate" },
              { val: "24/7", label: "Support" },
            ].map((s, i) => (
              <div key={s.label} className="relative">
                <div className="text-3xl font-serif font-bold text-accent">{s.val}</div>
                <div className="text-secondary/50 text-sm">{s.label}</div>
                {i < 3 && <div className="hidden md:block absolute right-[-16px] top-1 h-10 w-px bg-accent/20" />}
              </div>
            ))}
          </div>
        </div>

        {/* Right side - floating panels */}
        <div className="hidden lg:flex flex-col items-end gap-5 pr-8">
          {[
            { text: "Fast Delivery Network" },
            { text: "Bulk Supply Chain" },
            { text: "Nationwide Distribution" },
            { text: "Quality Assured" },
          ].map((item, i) => (
            <div
              key={item.text}
              className="bg-primary/50 backdrop-blur-sm border border-accent/20 rounded-2xl px-8 py-5 gold-glow animate-fade-up"
              style={{ animationDelay: `${(i + 1) * 0.15}s` }}
            >
              <span className="text-accent font-semibold">{item.text}</span>
            </div>
          ))}

          {/* Watch indicator */}
          <div className="flex items-center gap-3 mt-4 animate-fade-up" style={{ animationDelay: '0.8s' }}>
            <span className="text-secondary/50 text-sm">Watch our operations</span>
          </div>
        </div>
      </div>
    </div>

    {/* Bottom scroll indicator */}
    <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 animate-bounce">
      <div className="w-6 h-10 rounded-full border-2 border-accent/40 flex justify-center pt-2">
        <div className="w-1.5 h-3 rounded-full bg-accent/60" />
      </div>
    </div>
  </section>
);

export default Hero;
