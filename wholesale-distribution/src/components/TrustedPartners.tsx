const partners = [
  "Metro Cash & Carry", "Makro", "CostCo Supply", "FoodPanda Wholesale",
  "Al-Fatah Stores", "Imtiaz Super Market", "Carrefour", "HyperStar",
];

const TrustedPartners = () => (
  <section className="py-16 bg-secondary border-b border-border overflow-hidden">
    <div className="container mx-auto px-4">
      <div className="text-center mb-10">
        <span className="text-accent font-semibold text-sm uppercase tracking-widest">Trusted By</span>
        <h2 className="text-2xl font-serif font-bold text-foreground mt-2">
          Leading Businesses Rely on Our Distribution
        </h2>
      </div>

      {/* Scrolling marquee */}
      <div className="relative">
        <div className="flex animate-marquee gap-12">
          {[...partners, ...partners].map((name, i) => (
            <div
              key={`${name}-${i}`}
              className="flex-shrink-0 bg-card border border-border rounded-xl px-8 py-4 flex items-center justify-center min-w-[200px] hover-lift"
            >
              <span className="font-serif font-semibold text-foreground/70 text-lg whitespace-nowrap">{name}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default TrustedPartners;
