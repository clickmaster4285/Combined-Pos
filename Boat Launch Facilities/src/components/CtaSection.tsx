import { useInView } from "@/hooks/useInView";
import { useState } from "react";
import { MapPin, Mail, Phone } from "lucide-react";
import { toast } from "sonner";

const CtaSection = () => {
  const { ref, inView } = useInView();
  const [form, setForm] = useState({ name: "", email: "", contact: "", message: "" });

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
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          phone: form.contact,
          message: form.message,
        }),
      });
      if (response.ok) {
        toast.success("Thank you! We'll be in touch shortly.");
        setForm({ name: "", email: "", contact: "", message: "" });
      } else {
        toast.error("Failed to send message. Please try again.");
      }
    } catch (error) {
      toast.error("An error occurred. Please try again.");
    }
  };

  return (
    <section id="cta" className="section-padding relative overflow-hidden">
      {/* Deep ocean bg with center glow */}
      <div className="absolute inset-0 gradient-ocean-deep" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] opacity-10"
        style={{ background: "radial-gradient(circle, hsl(30,65%,47%), transparent 60%)" }} />

      <div ref={ref} className="relative z-10 max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className={`font-heading text-4xl md:text-5xl lg:text-6xl font-light text-foreground mb-4 transition-all duration-700 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}>
            Your Journey on the Ocean
            <br />
            <span className="text-gradient-sunset italic font-medium">Begins Here</span>
          </h2>
          <p className={`text-muted-foreground font-body max-w-xl mx-auto transition-all duration-700 delay-200 ${inView ? "opacity-100" : "opacity-0"}`}>
            Prefer email or phone? Reach us directly — we're happy to help with demos, support, or consultations.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div className={`glass-card p-8 md:p-10 transition-all duration-700 delay-300 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
            <h3 className="font-heading text-2xl font-medium text-foreground mb-6">Contact Us</h3>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-sm text-muted-foreground font-body mb-2">Name *</label>
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full bg-muted/50 border border-border rounded-lg px-4 py-3 text-foreground font-body text-sm focus:outline-none focus:border-primary transition-colors"
                  placeholder="Your full name"
                  maxLength={100}
                />
              </div>
              <div>
                <label className="block text-sm text-muted-foreground font-body mb-2">Email *</label>
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full bg-muted/50 border border-border rounded-lg px-4 py-3 text-foreground font-body text-sm focus:outline-none focus:border-primary transition-colors"
                  placeholder="your@email.com"
                  maxLength={255}
                />
              </div>
              <div>
                <label className="block text-sm text-muted-foreground font-body mb-2">Contact Number</label>
                <input
                  type="tel"
                  value={form.contact}
                  onChange={(e) => setForm({ ...form, contact: e.target.value })}
                  className="w-full bg-muted/50 border border-border rounded-lg px-4 py-3 text-foreground font-body text-sm focus:outline-none focus:border-primary transition-colors"
                  placeholder="+92 XXX XXXXXXX"
                  maxLength={20}
                />
              </div>
              <div>
                <label className="block text-sm text-muted-foreground font-body mb-2">Message *</label>
                <textarea
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  rows={4}
                  className="w-full bg-muted/50 border border-border rounded-lg px-4 py-3 text-foreground font-body text-sm focus:outline-none focus:border-primary transition-colors resize-none"
                  placeholder="Tell us about your dream voyage..."
                  maxLength={1000}
                />
              </div>
              <button type="submit" className="btn-hero w-full">
                Send Message
              </button>
            </form>
          </div>

          {/* Contact Info */}
          <div className={`flex flex-col justify-center gap-8 transition-all duration-700 delay-500 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
            <div className="glass-card p-6 flex items-start gap-4">
              <div className="w-12 h-12 rounded-full flex items-center justify-center shrink-0"
                style={{ background: "linear-gradient(135deg, hsla(170,75%,56%,0.15), hsla(30,65%,47%,0.1))" }}>
                <MapPin className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h4 className="font-heading text-lg font-medium text-foreground mb-1">Address</h4>
                <p className="text-muted-foreground text-sm font-body leading-relaxed">
                  Main PWD Rd, PWD Housing Society Sector A, PWD Society, Islamabad, Punjab 45700, Pakistan
                </p>
              </div>
            </div>

            <div className="glass-card p-6 flex items-start gap-4">
              <div className="w-12 h-12 rounded-full flex items-center justify-center shrink-0"
                style={{ background: "linear-gradient(135deg, hsla(170,75%,56%,0.15), hsla(30,65%,47%,0.1))" }}>
                <Mail className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h4 className="font-heading text-lg font-medium text-foreground mb-1">Email</h4>
                <a href="mailto:sales@clickmasters.pk" className="text-primary text-sm font-body hover:text-aqua transition-colors">
                  sales@clickmasters.pk
                </a>
              </div>
            </div>

            <div className="glass-card p-6 flex items-start gap-4">
              <div className="w-12 h-12 rounded-full flex items-center justify-center shrink-0"
                style={{ background: "linear-gradient(135deg, hsla(170,75%,56%,0.15), hsla(30,65%,47%,0.1))" }}>
                <Phone className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h4 className="font-heading text-lg font-medium text-foreground mb-1">Phone</h4>
                <p className="text-sm font-body">
                  <span className="text-muted-foreground">Customer support: </span>
                  <a href="tel:03325394285" className="text-primary hover:text-aqua transition-colors">0332-5394285</a>
                </p>
                <p className="text-sm font-body mt-1">
                  <span className="text-muted-foreground">Consultation: </span>
                  <a href="tel:03331116842" className="text-primary hover:text-aqua transition-colors">0333-1116842</a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CtaSection;
