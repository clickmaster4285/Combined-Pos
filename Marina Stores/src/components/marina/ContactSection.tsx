import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { MapPin, Mail, Phone, Send } from "lucide-react";
import { toast } from "sonner";

const ContactSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      toast.error("Please fill in all required fields.");
      return;
    }
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });
      if (response.ok) {
        toast.success("Message sent! We'll get back to you soon.");
        setForm({ name: "", email: "", phone: "", message: "" });
      } else {
        toast.error("Failed to send message. Please try again.");
      }
    } catch (error) {
      toast.error("An error occurred. Please try again.");
    }
  };

  return (
    <section id="contact" className="relative py-24 md:py-32 bg-ocean-midnight overflow-hidden" ref={ref}>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,hsla(30,62%,47%,0.06),transparent_60%)]" />
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-copper/20 to-transparent" />

      <div className="container mx-auto px-6 md:px-16 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-aqua font-sans text-sm tracking-[0.3em] uppercase mb-3">Get In Touch</p>
          <h2 className="font-serif text-3xl md:text-5xl font-bold text-foreground mb-4">
            Gear Up for Your Next{" "}
            <span className="text-gradient-aqua-copper">Journey on the Water</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Prefer email or phone? Reach us directly — we're happy to help with demos, support, or consultations.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Form */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="glass-card p-8 space-y-6"
          >
            {[
              { id: "name", label: "Name", type: "text", placeholder: "Your full name" },
              { id: "email", label: "Email", type: "email", placeholder: "your@email.com" },
              { id: "phone", label: "Contact Number", type: "tel", placeholder: "+92 XXX XXXXXXX" },
            ].map((field) => (
              <div key={field.id}>
                <label className="text-foreground text-sm font-medium mb-2 block">{field.label}</label>
                <input
                  type={field.type}
                  placeholder={field.placeholder}
                  value={form[field.id as keyof typeof form]}
                  onChange={(e) => setForm({ ...form, [field.id]: e.target.value })}
                  maxLength={field.id === "name" ? 100 : field.id === "email" ? 255 : 20}
                  className="w-full glass-input px-4 py-3 text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-aqua/40 focus:border-aqua/40 transition-all"
                />
              </div>
            ))}
            <div>
              <label className="text-foreground text-sm font-medium mb-2 block">Message</label>
              <textarea
                placeholder="Tell us how we can help..."
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                rows={4}
                maxLength={1000}
                className="w-full glass-input px-4 py-3 text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-aqua/40 focus:border-aqua/40 transition-all resize-none"
              />
            </div>
            <button
              type="submit"
              className="shimmer-btn w-full gradient-aqua-copper px-8 py-4 rounded-xl font-sans font-semibold text-primary-foreground glow-aqua transition-all duration-300 hover:scale-[1.02] flex items-center justify-center gap-2"
            >
              <Send className="h-4 w-4" /> Send Message
            </button>
          </motion.form>

          {/* Contact details */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="space-y-6"
          >
            {[
              {
                icon: MapPin,
                title: "Visit Us",
                lines: ["Main PWD Rd, PWD Housing Society Sector A,", "PWD Society, Islamabad, Punjab 45700, Pakistan"],
              },
              {
                icon: Mail,
                title: "Email Us",
                lines: ["sales@clickmasters.pk", "Customer Support"],
              },
              {
                icon: Phone,
                title: "Call Us",
                lines: ["0332-5394285 (Consultation)", "0333-1116842"],
              },
            ].map((item) => (
              <div key={item.title} className="glass-card p-6 flex gap-4">
                <div className="p-3 rounded-xl gradient-aqua-copper shrink-0 self-start">
                  <item.icon className="h-5 w-5 text-primary-foreground" />
                </div>
                <div>
                  <h4 className="font-serif text-foreground font-semibold mb-1">{item.title}</h4>
                  {item.lines.map((line) => (
                    <p key={line} className="text-muted-foreground text-sm">{line}</p>
                  ))}
                </div>
              </div>
            ))}

            {/* Map placeholder */}
            <div className="glass-card overflow-hidden h-48">
              <iframe
                title="Marina Stores Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3321.123!2d73.048!3d33.648!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzPCsDM4JzUyLjgiTiA3M8KwMDInNTMuMyJF!5e0!3m2!1sen!2s!4v1"
                className="w-full h-full border-0 opacity-70"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
