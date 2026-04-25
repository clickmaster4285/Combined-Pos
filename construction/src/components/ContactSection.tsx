import { useState } from "react";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Send } from "lucide-react";
import { toast } from "sonner";

const contactInfo = [
  { icon: Phone, label: "Customer Support", value: "0332-5394285" },
  { icon: Phone, label: "Consultation", value: "0333-1116842" },
  { icon: Mail, label: "Email", value: "marketing@clickmasters.pk" },
  { icon: MapPin, label: "Address", value: "Main PWD Rd, PWD Housing Society Sector A, Islamabad, Pakistan" },
];

const ContactSection = () => {
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      toast.error("Please fill in all required fields.");
      return;
    }
    setLoading(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        toast.success("Message sent successfully!");
        setForm({ name: "", email: "", phone: "", message: "" });
      } else {
        toast.error("Failed to send. Please try again.");
      }
    } catch {
      toast.error("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="py-20 md:py-28 bg-background industrial-texture">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="text-accent font-semibold text-sm tracking-widest uppercase">Get In Touch</span>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-foreground mt-3">
            Contact Us
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Form */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-5"
          >
            {[
              { name: "name" as const, label: "Full Name", type: "text", required: true },
              { name: "email" as const, label: "Email Address", type: "email", required: true },
              { name: "phone" as const, label: "Phone Number", type: "tel", required: false },
            ].map((f) => (
              <div key={f.name}>
                <label className="text-foreground text-sm font-medium mb-1.5 block">{f.label}</label>
                <input
                  type={f.type}
                  required={f.required}
                  value={form[f.name]}
                  onChange={(e) => setForm({ ...form, [f.name]: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg bg-card border border-border focus:border-accent focus:ring-1 focus:ring-accent outline-none text-foreground text-sm transition-colors"
                  maxLength={f.name === "email" ? 255 : 100}
                />
              </div>
            ))}
            <div>
              <label className="text-foreground text-sm font-medium mb-1.5 block">Message</label>
              <textarea
                required
                rows={4}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="w-full px-4 py-3 rounded-lg bg-card border border-border focus:border-accent focus:ring-1 focus:ring-accent outline-none text-foreground text-sm transition-colors resize-none"
                maxLength={1000}
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="gradient-cta text-accent-foreground px-8 py-3.5 rounded-lg font-semibold text-sm flex items-center gap-2 hover:opacity-90 transition-opacity disabled:opacity-50"
            >
              {loading ? "Sending..." : "Send Message"} <Send className="w-4 h-4" />
            </button>
          </motion.form>

          {/* Info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            {contactInfo.map((c) => (
              <div key={c.label} className="flex items-start gap-4 p-4 bg-card rounded-xl border border-border">
                <div className="w-10 h-10 rounded-lg gradient-cta flex items-center justify-center shrink-0">
                  <c.icon className="w-5 h-5 text-accent-foreground" />
                </div>
                <div>
                  <p className="text-foreground font-medium text-sm">{c.label}</p>
                  <p className="text-muted-foreground text-sm">{c.value}</p>
                </div>
              </div>
            ))}

            {/* Map placeholder */}
            <div className="rounded-xl overflow-hidden border border-border h-48 bg-card flex items-center justify-center">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3321.5!2d73.0479!3d33.6844!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzPCsDQxJzA0LjAiTiA3M8KwMDInNTIuNCJF!5e0!3m2!1sen!2spk!4v1"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                title="Location map"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
