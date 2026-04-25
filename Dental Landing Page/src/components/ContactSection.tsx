import { motion } from "framer-motion";
import { MapPin, Mail, Phone, Copy, CheckCircle2 } from "lucide-react";
import { useState } from "react";

const contacts = [
  { icon: MapPin, label: "Clinic Address", value: "Main PWD Rd, PWD Housing Society Sector A\nIslamabad, Punjab, Pakistan" },
  { icon: Mail, label: "Email", value: "marketing@clickmasters.pk" },
  { icon: Phone, label: "Customer Support", value: "0332-5394285" },
  { icon: Phone, label: "Dental Consultation", value: "0333-1116842" },
];

const ContactSection = () => {
  const [copied, setCopied] = useState<string | null>(null);

  const copyText = (text: string) => {
    navigator.clipboard.writeText(text.replace(/\n/g, ", "));
    setCopied(text);
    setTimeout(() => setCopied(null), 2000);
  };

  return (
    <section id="contact" className="section-padding bg-background">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-sm font-semibold tracking-widest uppercase text-primary mb-3 block">Get in Touch</span>
          <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground mb-4">
            Contact <span className="text-gradient-dental">Us</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
          {contacts.map((c, i) => (
            <motion.div
              key={c.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass-card rounded-2xl p-6 text-center group hover:glow-aqua transition-all duration-300 cursor-pointer"
              onClick={() => copyText(c.value)}
            >
              <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <c.icon className="w-6 h-6 text-primary" />
              </div>
              <p className="text-xs text-muted-foreground mb-2 font-medium uppercase tracking-wide">{c.label}</p>
              <p className="text-sm text-foreground font-medium whitespace-pre-line leading-relaxed">{c.value}</p>
              <div className="mt-3 flex items-center justify-center gap-1 text-xs text-muted-foreground">
                {copied === c.value ? (
                  <><CheckCircle2 className="w-3.5 h-3.5 text-dental-mint" /> Copied!</>
                ) : (
                  <><Copy className="w-3.5 h-3.5" /> Click to copy</>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
