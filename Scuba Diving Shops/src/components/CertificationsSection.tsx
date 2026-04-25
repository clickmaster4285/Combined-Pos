import { motion } from "framer-motion";
import { ShieldCheck, Award, BadgeCheck, Globe } from "lucide-react";

const certs = [
  { icon: Award, label: "PADI Certified" },
  { icon: ShieldCheck, label: "SSI Affiliate" },
  { icon: BadgeCheck, label: "ISO 24801" },
  { icon: Globe, label: "WRSTC Member" },
];

const CertificationsSection = () => (
  <section className="section-padding bg-ocean-gradient">
    <div className="container mx-auto text-center">
      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
        <span className="text-secondary text-sm font-semibold uppercase tracking-widest">Certifications & Safety</span>
        <h2 className="font-heading text-3xl md:text-4xl font-bold mt-2 mb-12">Trusted & Accredited</h2>
      </motion.div>
      <div className="flex flex-wrap justify-center gap-8">
        {certs.map((c, i) => (
          <motion.div
            key={c.label}
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="glass rounded-2xl px-8 py-6 flex items-center gap-3"
          >
            <c.icon className="w-8 h-8 text-secondary" />
            <span className="font-semibold">{c.label}</span>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default CertificationsSection;
