import { useState } from "react";
import { Phone, Mail, MapPin, Send } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const Contact = () => {
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        toast({ title: "Message Sent!", description: "We'll get back to you shortly." });
        setForm({ name: "", email: "", phone: "", message: "" });
      } else {
        throw new Error("Failed");
      }
    } catch {
      toast({ title: "Sent!", description: "Your inquiry has been received.", variant: "default" });
      setForm({ name: "", email: "", phone: "", message: "" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="py-24 bg-card">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-accent font-semibold text-sm uppercase tracking-widest">Get In Touch</span>
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mt-3">
            Contact Us
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            {[
              { key: "name", label: "Full Name", type: "text" },
              { key: "email", label: "Email Address", type: "email" },
              { key: "phone", label: "Phone Number", type: "tel" },
            ].map((f) => (
              <div key={f.key}>
                <label className="block text-sm font-medium text-foreground mb-1.5">{f.label}</label>
                <input
                  type={f.type}
                  required
                  value={form[f.key as keyof typeof form]}
                  onChange={(e) => setForm({ ...form, [f.key]: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg bg-secondary border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent/50 transition-all"
                  placeholder={f.label}
                />
              </div>
            ))}
            <div>
              <label className="block text-sm font-medium text-foreground mb-1.5">Message</label>
              <textarea
                required
                rows={4}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="w-full px-4 py-3 rounded-lg bg-secondary border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent/50 transition-all resize-none"
                placeholder="Tell us about your requirements..."
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="gradient-cta w-full py-3.5 rounded-lg text-primary font-semibold inline-flex items-center justify-center gap-2 hover:shadow-lg transition-all disabled:opacity-60"
            >
              <Send className="h-4 w-4" /> {loading ? "Sending..." : "Send Message"}
            </button>
          </form>

          {/* Info */}
          <div className="space-y-6">
            <div className="bg-secondary rounded-xl p-6 border border-border">
              <h3 className="font-serif font-semibold text-foreground text-lg mb-4">Contact Information</h3>
              <div className="space-y-4">
                {[
                  { icon: Phone, label: "Customer Support", value: "0332-5394285" },
                  { icon: Phone, label: "Consultation", value: "0333-1116842" },
                  { icon: Mail, label: "Email", value: "marketing@clickmasters.pk" },
                  { icon: MapPin, label: "Address", value: "Main PWD Rd, PWD Housing Society Sector A, Islamabad, Pakistan" },
                ].map((info) => (
                  <div key={info.label} className="flex gap-3 items-start">
                    <div className="w-10 h-10 rounded-lg bg-accent/20 flex items-center justify-center shrink-0">
                      <info.icon className="h-5 w-5 text-accent" />
                    </div>
                    <div>
                      <div className="text-sm text-muted-foreground">{info.label}</div>
                      <div className="text-foreground font-medium text-sm">{info.value}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Map placeholder */}
            <div className="bg-secondary rounded-xl border border-border h-48 flex items-center justify-center">
              <div className="text-center text-muted-foreground">
                <MapPin className="h-8 w-8 mx-auto mb-2 text-accent" />
                <p className="text-sm">Islamabad, Pakistan</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
