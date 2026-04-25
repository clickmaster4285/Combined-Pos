import { motion } from "framer-motion";
import { Shield, Lock, CloudUpload, KeyRound } from "lucide-react";

const securityFeatures = [
  { icon: Lock, title: "Encrypted Storage", desc: "End-to-end encryption for all clinic and patient data." },
  { icon: KeyRound, title: "Role-Based Access", desc: "Granular permission controls for every staff member." },
  { icon: CloudUpload, title: "Cloud Backups", desc: "Automated daily backups with instant recovery options." },
  { icon: Shield, title: "Secure Records", desc: "HIPAA-compliant patient record management system." },
];

export default function SecuritySection() {
  return (
    <section className="py-24 gradient-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl gradient-gold mb-6 shadow-glow-gold">
            <Shield className="w-8 h-8 text-gold-foreground" />
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-cocoa-foreground">
            Enterprise-Grade Security
          </h2>
          <p className="text-cocoa-foreground/50 mt-4 max-w-2xl mx-auto">
            Your clinic data is protected with industry-leading security measures.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {securityFeatures.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass-card-dark p-6 rounded-3xl hover-lift"
            >
              <div className="w-12 h-12 rounded-2xl bg-gold/10 flex items-center justify-center mb-4">
                <f.icon className="w-6 h-6 text-gold" />
              </div>
              <h3 className="font-heading font-semibold text-cocoa-foreground">{f.title}</h3>
              <p className="text-sm text-cocoa-foreground/50 mt-2">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
