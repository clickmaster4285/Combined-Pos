import { MapPin, Truck, Warehouse as WarehouseIcon } from "lucide-react";

const Distribution = () => (
  <section id="distribution" className="py-24 gradient-hero text-secondary">
    <div className="container mx-auto px-4">
      <div className="text-center max-w-2xl mx-auto mb-16">
        <span className="text-accent font-semibold text-sm uppercase tracking-widest">Coverage</span>
        <h2 className="text-3xl md:text-4xl font-serif font-bold mt-3">
          Reliable Distribution Across Regions
        </h2>
        <p className="text-secondary/60 mt-4">
          Our extensive logistics network ensures your goods reach every corner—on time, every time.
        </p>
      </div>

      {/* Map-style visualization */}
      <div className="relative max-w-4xl mx-auto">
        <div className="bg-primary/50 border border-accent/20 rounded-2xl p-8 md:p-12 backdrop-blur-sm">
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: MapPin, title: "50+ Coverage Areas", desc: "Delivering to major cities and regional hubs nationwide." },
              { icon: Truck, title: "200+ Fleet Vehicles", desc: "Refrigerated and dry cargo trucks for all product types." },
              { icon: WarehouseIcon, title: "12 Warehouses", desc: "Strategically located facilities for rapid dispatch." },
            ].map((item) => (
              <div key={item.title} className="text-center space-y-3">
                <div className="w-14 h-14 mx-auto rounded-full bg-accent/20 flex items-center justify-center">
                  <item.icon className="h-7 w-7 text-accent" />
                </div>
                <h3 className="font-serif font-semibold text-lg">{item.title}</h3>
                <p className="text-secondary/60 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>

          {/* Decorative map dots */}
          <div className="mt-10 relative h-32 flex items-center justify-center">
            <div className="flex gap-3 flex-wrap justify-center">
              {Array.from({ length: 20 }).map((_, i) => (
                <div
                  key={i}
                  className="w-2.5 h-2.5 rounded-full bg-accent/40"
                  style={{
                    animationDelay: `${i * 0.1}s`,
                    opacity: 0.3 + Math.random() * 0.7,
                  }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default Distribution;
