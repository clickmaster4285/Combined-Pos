import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import {
  Pill,
  ShoppingBag,
  HeadphonesIcon,
  Truck,
  Stethoscope,
  FlaskConical,
} from "lucide-react";

const services = [
  { icon: Pill, title: "Prescription Medicines", desc: "Verified prescriptions filled by licensed pharmacists with genuine medicines." },
  { icon: ShoppingBag, title: "OTC Medicines", desc: "Over-the-counter medicines available without prescription, delivered fast." },
  { icon: HeadphonesIcon, title: "24/7 Pharmacy Support", desc: "Round-the-clock expert pharmacist support for all your health queries." },
  { icon: Truck, title: "Home Delivery", desc: "Fast dispatch and doorstep delivery within 30-60 minutes in your area." },
  { icon: Stethoscope, title: "Doctor Consultation", desc: "Connect with certified doctors online for prescriptions and health advice." },
  { icon: FlaskConical, title: "Lab Test Booking", desc: "Book diagnostic lab tests from home with sample collection at your doorstep." },
];

function ServiceCard({ service, index }: { service: typeof services[0]; index: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });
  const Icon = service.icon;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      whileHover={{ y: -8, scale: 1.02 }}
      className="glass-card group cursor-pointer p-8 transition-shadow hover:glow-emerald"
    >
      <div className="mb-5 inline-flex rounded-2xl gradient-emerald p-4">
        <Icon className="h-7 w-7 text-white" />
      </div>
      <h3 className="mb-3 font-display text-xl font-semibold text-foreground">
        {service.title}
      </h3>
      <p className="text-sm leading-relaxed text-muted-foreground">
        {service.desc}
      </p>
    </motion.div>
  );
}

export default function ServicesSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="services" className="section-padding bg-background">
      <div className="mx-auto max-w-7xl">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <span className="mb-4 inline-block rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary">
            Our Services
          </span>
          <h2 className="font-display text-3xl font-bold text-foreground md:text-5xl">
            Comprehensive <span className="text-gradient-emerald">Healthcare</span> Solutions
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            From prescription medicines to doctor consultations, we provide end-to-end pharmacy care.
          </p>
        </motion.div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <ServiceCard key={s.title} service={s} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
