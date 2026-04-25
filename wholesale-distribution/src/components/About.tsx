import heroImg from "@/assets/hero-warehouse.jpg";

const About = () => (
  <section id="about" className="py-24 bg-card">
    <div className="container mx-auto px-4">
      <div className="grid lg:grid-cols-2 gap-12 items-center">
        <div className="relative rounded-2xl overflow-hidden">
          <img
            src={heroImg}
            alt="Warehouse team at work"
            className="w-full h-80 lg:h-[450px] object-cover"
            loading="lazy"
            width={800}
            height={450}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-primary/60 to-transparent" />
        </div>

        <div className="space-y-6">
          <span className="text-accent font-semibold text-sm uppercase tracking-widest">About Us</span>
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground">
            Your Trusted Wholesale Distribution Partner
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            We are a trusted wholesale and distribution company delivering high-volume
            goods to retail chains, restaurants, and wholesale markets with speed,
            accuracy, and reliability.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            With decades of combined experience and a vast logistics network, we ensure
            your supply chain runs smoothly—so you can focus on growing your business.
          </p>
          <div className="grid grid-cols-2 gap-4 pt-4">
            {[
              { val: "20+", label: "Years Experience" },
              { val: "500+", label: "Happy Clients" },
            ].map((s) => (
              <div key={s.label} className="bg-secondary rounded-lg p-4">
                <div className="text-2xl font-serif font-bold text-accent">{s.val}</div>
                <div className="text-muted-foreground text-sm">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default About;
