import { motion } from "framer-motion";
import { MapPin, Globe, Building2, TruckIcon } from "lucide-react";

const regions = [
  { name: "Punjab Region", cities: "Islamabad, Rawalpindi, Lahore, Faisalabad", projects: "200+" },
  { name: "Sindh Region", cities: "Karachi, Hyderabad, Sukkur", projects: "120+" },
  { name: "KPK Region", cities: "Peshawar, Mardan, Abbottabad", projects: "80+" },
  { name: "Balochistan Region", cities: "Quetta, Gwadar", projects: "50+" },
];

const CoverageSection = () => (
  <section className="py-20 md:py-28 bg-background industrial-texture">
    <div className="container mx-auto px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <span className="text-accent font-semibold text-sm tracking-widest uppercase">Coverage</span>
        <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-foreground mt-3">
          Nationwide Service Coverage
        </h2>
        <div className="w-16 h-1 gradient-cta mx-auto mt-4 rounded-full" />
        <p className="text-muted-foreground mt-6 max-w-2xl mx-auto text-lg">
          Delivering construction materials across all major regions with dedicated logistics hubs.
        </p>
      </motion.div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {regions.map((r, i) => (
          <motion.div
            key={r.name}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="bg-card rounded-2xl border border-border p-6 hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300"
          >
            <MapPin className="w-8 h-8 text-accent mb-4" strokeWidth={1.5} />
            <h3 className="font-display text-xl text-foreground mb-2">{r.name}</h3>
            <p className="text-muted-foreground text-sm mb-3">{r.cities}</p>
            <div className="flex items-center gap-2 pt-3 border-t border-border">
              <Building2 className="w-4 h-4 text-accent" strokeWidth={1.5} />
              <span className="text-foreground font-semibold text-sm">{r.projects}</span>
              <span className="text-muted-foreground text-xs">projects served</span>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Key metrics */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12 bg-primary rounded-2xl p-8"
      >
        {[
          { icon: Globe, value: "4", label: "Regions Covered" },
          { icon: MapPin, value: "25+", label: "Cities Served" },
          { icon: TruckIcon, value: "50+", label: "Delivery Vehicles" },
          { icon: Building2, value: "450+", label: "Active Projects" },
        ].map((m) => (
          <div key={m.label} className="text-center">
            <m.icon className="w-6 h-6 text-accent mx-auto mb-2" strokeWidth={1.5} />
            <p className="font-display text-2xl md:text-3xl text-primary-foreground">{m.value}</p>
            <p className="text-concrete/50 text-xs mt-1">{m.label}</p>
          </div>
        ))}
      </motion.div>
    </div>
  </section>
);

export default CoverageSection;
