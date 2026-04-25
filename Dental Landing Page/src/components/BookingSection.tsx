import { useState } from "react";
import { motion } from "framer-motion";
import { Send, CheckCircle2 } from "lucide-react";

const treatments = [
  "Teeth Cleaning & Scaling",
  "Dental Implants",
  "Teeth Whitening",
  "Root Canal Treatment",
  "Braces & Orthodontics",
  "Cosmetic Dentistry",
];

const BookingSection = () => {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "", email: "", phone: "", treatment: "", date: "", message: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          phone: form.phone,
          message: form.message,
        }),
      });
      if (response.ok) {
        setSubmitted(true);
        setTimeout(() => setSubmitted(false), 4000);
        setForm({ name: "", email: "", phone: "", treatment: "", date: "", message: "" });
      } else {
        alert("Failed to send request. Please try again.");
      }
    } catch (error) {
      alert("An error occurred. Please try again.");
    }
  };

  const inputClass = "w-full px-5 py-4 rounded-2xl bg-muted/50 border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all font-body text-sm";

  return (
    <section id="booking" className="section-padding dental-gradient">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-sm font-semibold tracking-widest uppercase text-primary mb-3 block">Appointment</span>
          <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground mb-4">
            Book Your Dental <span className="text-gradient-dental">Appointment Today</span>
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-2xl mx-auto"
        >
          {submitted ? (
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="glass-card rounded-3xl p-12 text-center"
            >
              <div className="text-6xl mb-4">😁</div>
              <CheckCircle2 className="w-16 h-16 text-dental-mint mx-auto mb-4" />
              <h3 className="font-display text-2xl font-bold text-foreground mb-2">Appointment Confirmed!</h3>
              <p className="text-muted-foreground">We'll contact you shortly to confirm your booking.</p>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="glass-card rounded-3xl p-8 md:p-12 space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <input
                  type="text"
                  placeholder="Full Name"
                  required
                  maxLength={100}
                  className={inputClass}
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                />
                <input
                  type="email"
                  placeholder="Email Address"
                  required
                  maxLength={255}
                  className={inputClass}
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <input
                  type="tel"
                  placeholder="Phone Number"
                  required
                  maxLength={20}
                  className={inputClass}
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                />
                <select
                  required
                  className={inputClass}
                  value={form.treatment}
                  onChange={(e) => setForm({ ...form, treatment: e.target.value })}
                >
                  <option value="">Select Treatment</option>
                  {treatments.map((t) => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>
              </div>
              <input
                type="date"
                required
                className={inputClass}
                value={form.date}
                onChange={(e) => setForm({ ...form, date: e.target.value })}
              />
              <textarea
                placeholder="Message / Concern (optional)"
                rows={4}
                maxLength={1000}
                className={inputClass + " resize-none"}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
              />
              <button type="submit" className="btn-dental-primary w-full flex items-center justify-center gap-2 animate-pulse-glow">
                <Send className="w-5 h-5" />
                Confirm Appointment
              </button>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
};

export default BookingSection;
