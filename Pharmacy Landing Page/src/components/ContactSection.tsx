import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { MapPin, Mail, Phone, Copy, Check, Send } from "lucide-react";

const contactInfo = [
  {
    icon: MapPin,
    label: "Address",
    value: "Main PWD Rd, PWD Housing Society Sector A, PWD Society, Islamabad, Punjab 45700, Pakistan",
    copyable: false,
  },
  { icon: Mail, label: "Email", value: "marketing@clickmasters.pk", copyable: true },
  { icon: Phone, label: "Customer Support", value: "0332-5394285", copyable: true },
  { icon: Phone, label: "Consultation", value: "0333-1116842", copyable: true },
];

export default function ContactSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [copied, setCopied] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", phone: "", message: "" });

  const handleCopy = (val: string) => {
    navigator.clipboard.writeText(val);
    setCopied(val);
    setTimeout(() => setCopied(null), 2000);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });
      if (response.ok) {
        setSubmitted(true);
        setFormData({ name: "", email: "", phone: "", message: "" });
        setTimeout(() => setSubmitted(false), 3000);
      } else {
        alert("Failed to send request. Please try again.");
      }
    } catch (error) {
      alert("An error occurred. Please try again.");
    }
  };

  return (
    <section id="contact" className="section-padding bg-muted/50">
      <div className="mx-auto max-w-7xl">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <span className="mb-4 inline-block rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary">
            Get In Touch
          </span>
          <h2 className="font-display text-3xl font-bold text-foreground md:text-5xl">
            Get Expert <span className="text-gradient-emerald">Pharmacy Support</span> Anytime
          </h2>
        </motion.div>

        <div className="grid gap-8 lg:grid-cols-2">
          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <form onSubmit={handleSubmit} className="glass-card space-y-5 p-8 md:p-10">
              {[
                { name: "name", label: "Full Name", type: "text" },
                { name: "email", label: "Email Address", type: "email" },
                { name: "phone", label: "Phone Number", type: "tel" },
              ].map((field) => (
                <div key={field.name} className="group relative">
                  <input
                    type={field.type}
                    placeholder={field.label}
                    required
                    value={formData[field.name as keyof typeof formData]}
                    onChange={(e) => setFormData(prev => ({ ...prev, [field.name]: e.target.value }))}
                    className="w-full rounded-2xl border border-border bg-card px-5 py-4 text-foreground placeholder-muted-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
                  />
                </div>
              ))}
              <textarea
                placeholder="Your Message"
                rows={4}
                required
                value={formData.message}
                onChange={(e) => setFormData(prev => ({ ...prev, message: e.target.value }))}
                className="w-full rounded-2xl border border-border bg-card px-5 py-4 text-foreground placeholder-muted-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20 resize-none"
              />

              <button
                type="submit"
                className="w-full rounded-2xl bg-gold py-4 text-base font-bold text-gold-foreground transition hover:opacity-90 glow-gold flex items-center justify-center gap-2"
              >
                {submitted ? (
                  <>
                    <Check className="h-5 w-5" /> Request Sent!
                  </>
                ) : (
                  <>
                    <Send className="h-5 w-5" /> Send Request
                  </>
                )}
              </button>
            </form>
          </motion.div>

          {/* Contact info */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col gap-4"
          >
            {contactInfo.map((c, i) => (
              <motion.div
                key={c.label + c.value}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.4, delay: 0.4 + i * 0.1 }}
                className="glass-card group flex items-start gap-4 p-6 transition hover:glow-emerald"
              >
                <div className="rounded-xl gradient-emerald p-3">
                  <c.icon className="h-5 w-5 text-white" />
                </div>
                <div className="flex-1">
                  <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                    {c.label}
                  </p>
                  <p className="mt-1 text-sm font-medium text-foreground leading-relaxed">
                    {c.value}
                  </p>
                </div>
                {c.copyable && (
                  <button
                    onClick={() => handleCopy(c.value)}
                    className="rounded-lg border border-border p-2 text-muted-foreground transition hover:bg-accent hover:text-foreground"
                    aria-label={`Copy ${c.label}`}
                  >
                    {copied === c.value ? (
                      <Check className="h-4 w-4 text-primary" />
                    ) : (
                      <Copy className="h-4 w-4" />
                    )}
                  </button>
                )}
              </motion.div>
            ))}

            {/* Map embed placeholder */}
            <div className="glass-card overflow-hidden">
              <iframe
                title="Majestic Pharmacy Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3321.5!2d73.05!3d33.65!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sPWD+Housing+Society+Islamabad!5e0!3m2!1sen!2spk!4v1"
                className="h-48 w-full border-0"
                loading="lazy"
                allowFullScreen
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
