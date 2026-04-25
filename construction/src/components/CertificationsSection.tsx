import { motion } from "framer-motion";
import { ShieldCheck, Award, HardHat, ClipboardCheck, Fingerprint, BadgeCheck } from "lucide-react";

const certs = [
  { icon: ShieldCheck, title: "ISO 9001 Certified", desc: "Quality management systems ensuring consistent product standards." },
  { icon: HardHat, title: "OSHA Compliant", desc: "Full compliance with occupational safety and health regulations." },
  { icon: Award, title: "Industry Accredited", desc: "Recognized by leading construction industry associations." },
  { icon: ClipboardCheck, title: "Quality Inspected", desc: "Every shipment undergoes multi-point quality inspection." },
  { icon: Fingerprint, title: "Material Traceability", desc: "Complete supply chain traceability for all materials." },
  { icon: BadgeCheck, title: "Certified Partners", desc: "We work exclusively with certified manufacturers." },
];

const CertificationsSection = () => (
  <section className="py-20 md:py-28 gradient-hero relative overflow-hidden">
    <div className="absolute inset-0 opacity-5">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border border-accent/20 rounded-full" />
    </div>
    <div className="container mx-auto px-4 relative z-10">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <span className="text-accent font-semibold text-sm tracking-widest uppercase">Trust & Safety</span>
        <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-primary-foreground mt-3">
          Certifications & Compliance
        </h2>
        <div className="w-16 h-1 gradient-cta mx-auto mt-4 rounded-full" />
        <p className="text-concrete/60 mt-6 max-w-2xl mx-auto text-lg">
          We maintain the highest standards of quality, safety, and regulatory compliance.
        </p>
      </motion.div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {certs.map((c, i) => (
          <motion.div
            key={c.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
            className="flex items-start gap-4 p-6 rounded-2xl border border-accent/10 bg-steel-light/20 backdrop-blur-sm hover:border-accent/30 transition-all"
          >
            <div className="w-12 h-12 rounded-xl gradient-cta flex items-center justify-center shrink-0 shadow-md">
              <c.icon className="w-6 h-6 text-accent-foreground" strokeWidth={1.5} />
            </div>
            <div>
              <h3 className="font-display text-lg text-primary-foreground mb-1">{c.title}</h3>
              <p className="text-concrete/50 text-sm leading-relaxed">{c.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default CertificationsSection;
