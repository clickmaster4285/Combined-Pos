import { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Mail, Phone, Send } from "lucide-react";

export default function ContactSection() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        setStatus("sent");
        setForm({ name: "", email: "", phone: "", message: "" });
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="py-24 gradient-champagne">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-gold font-semibold text-sm uppercase tracking-wider">Contact</span>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-foreground mt-3">
            Get in Touch
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-12">
          <motion.form
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            onSubmit={handleSubmit}
            className="lg:col-span-3 glass-card p-8 rounded-3xl space-y-5 shadow-warm"
          >
            {[
              { name: "name" as const, label: "Name", type: "text" },
              { name: "email" as const, label: "Email", type: "email" },
              { name: "phone" as const, label: "Phone", type: "tel" },
            ].map((field) => (
              <div key={field.name}>
                <label className="text-sm font-medium text-foreground mb-1 block">{field.label}</label>
                <input
                  type={field.type}
                  required
                  value={form[field.name]}
                  onChange={(e) => setForm({ ...form, [field.name]: e.target.value })}
                  className="w-full px-4 py-3 rounded-2xl bg-background border border-champagne focus:border-gold focus:ring-2 focus:ring-gold/20 outline-none transition-all text-foreground"
                />
              </div>
            ))}
            <div>
              <label className="text-sm font-medium text-foreground mb-1 block">Message</label>
              <textarea
                required
                rows={4}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="w-full px-4 py-3 rounded-2xl bg-background border border-champagne focus:border-gold focus:ring-2 focus:ring-gold/20 outline-none transition-all text-foreground resize-none"
              />
            </div>
            <button
              type="submit"
              disabled={status === "sending"}
              className="gradient-gold text-gold-foreground px-8 py-3.5 rounded-2xl font-semibold inline-flex items-center gap-2 hover:scale-105 transition-transform disabled:opacity-60 shadow-glow-gold"
            >
              <Send className="w-4 h-4" />
              {status === "sending" ? "Sending..." : status === "sent" ? "Sent!" : "Send Message"}
            </button>
            {status === "error" && (
              <p className="text-destructive text-sm">Something went wrong. Please try again.</p>
            )}
          </motion.form>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-2 space-y-6"
          >
            <div className="glass-card p-6 rounded-3xl shadow-warm">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-gold/10 flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5 text-gold" />
                </div>
                <div>
                  <h3 className="font-heading font-semibold text-foreground">Address</h3>
                  <p className="text-sm text-muted-foreground mt-1">
                    Main PWD Rd, PWD Housing Society Sector A, Islamabad, Punjab 45700, Pakistan
                  </p>
                </div>
              </div>
            </div>
            <div className="glass-card p-6 rounded-3xl shadow-warm">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-gold/10 flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5 text-gold" />
                </div>
                <div>
                  <h3 className="font-heading font-semibold text-foreground">Email</h3>
                  <p className="text-sm text-muted-foreground mt-1">marketing@clickmasters.pk</p>
                </div>
              </div>
            </div>
            <div className="glass-card p-6 rounded-3xl shadow-warm">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-gold/10 flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5 text-gold" />
                </div>
                <div>
                  <h3 className="font-heading font-semibold text-foreground">Phone</h3>
                  <p className="text-sm text-muted-foreground mt-1">Support: 0332-5394285</p>
                  <p className="text-sm text-muted-foreground">Consultation: 0333-1116842</p>
                </div>
              </div>
            </div>

            <div className="glass-card rounded-3xl overflow-hidden h-48 shadow-warm">
              <div className="w-full h-full bg-champagne/50 flex items-center justify-center">
                <MapPin className="w-8 h-8 text-gold/40" />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
