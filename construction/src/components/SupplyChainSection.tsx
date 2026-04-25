import { motion } from "framer-motion";
import { Warehouse as WarehouseIcon, TruckIcon, MapPin, CheckCircle2, ArrowRight } from "lucide-react";
import warehouseImg from "@/assets/warehouse.jpg";
import trucksImg from "@/assets/delivery-trucks.jpg";

const features = [
  { icon: WarehouseIcon, text: "Centralized warehouse operations" },
  { icon: TruckIcon, text: "Nationwide delivery fleet" },
  { icon: MapPin, text: "Strategic distribution points" },
  { icon: CheckCircle2, text: "Real-time inventory tracking" },
];

const flowSteps = [
  { step: "01", title: "Source", desc: "Materials sourced from certified manufacturers" },
  { step: "02", title: "Store", desc: "Warehoused in secure, organized facilities" },
  { step: "03", title: "Ship", desc: "Dispatched via optimized logistics routes" },
  { step: "04", title: "Deliver", desc: "On-time arrival at your site or store" },
];

const SupplyChainSection = () => (
  <section className="py-20 md:py-28 gradient-hero relative overflow-hidden">
    <div className="container mx-auto px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <span className="text-accent font-semibold text-sm tracking-widest uppercase">Supply Chain</span>
        <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-primary-foreground mt-3">
          Reliable Construction Supply Chain
        </h2>
        <div className="w-16 h-1 gradient-cta mx-auto mt-4 rounded-full" />
      </motion.div>

      {/* Distribution Flow */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-16">
        {flowSteps.map((f, i) => (
          <motion.div
            key={f.step}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="relative bg-steel-light/40 backdrop-blur-sm border border-accent/10 rounded-xl p-6 text-center"
          >
            <span className="font-display text-4xl text-accent/20">{f.step}</span>
            <h4 className="font-display text-xl text-primary-foreground mt-2">{f.title}</h4>
            <p className="text-concrete/50 text-xs mt-2">{f.desc}</p>
            {i < flowSteps.length - 1 && (
              <ArrowRight className="hidden lg:block absolute -right-3 top-1/2 -translate-y-1/2 text-accent/40 w-5 h-5 z-10" />
            )}
          </motion.div>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="space-y-6"
        >
          <p className="text-concrete/80 leading-relaxed text-lg">
            Our integrated supply chain ensures construction materials move from warehouse to
            worksite with maximum efficiency. We handle bulk logistics, inventory management,
            and last-mile delivery so you can focus on building.
          </p>
          <div className="grid sm:grid-cols-2 gap-4">
            {features.map((f) => (
              <div key={f.text} className="flex items-center gap-3 bg-steel-light/30 rounded-lg p-3 border border-accent/10">
                <f.icon className="w-5 h-5 text-accent shrink-0" strokeWidth={1.5} />
                <span className="text-concrete/70 text-sm">{f.text}</span>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 gap-4"
        >
          <img src={warehouseImg} alt="Warehouse" loading="lazy" width={1920} height={1080} className="rounded-xl object-cover h-56 w-full shadow-lg" />
          <img src={trucksImg} alt="Delivery trucks" loading="lazy" width={1280} height={720} className="rounded-xl object-cover h-56 w-full shadow-lg mt-8" />
        </motion.div>
      </div>
    </div>
  </section>
);

export default SupplyChainSection;
