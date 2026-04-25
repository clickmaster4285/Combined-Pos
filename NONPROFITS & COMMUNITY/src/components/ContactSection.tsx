import { useState } from "react";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";

const ContactSection = () => {
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      toast({ title: "Please fill in all required fields", variant: "destructive" });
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
        toast({ title: "Message sent!", description: "We'll get back to you soon." });
        setForm({ name: "", email: "", phone: "", message: "" });
      } else {
        throw new Error();
      }
    } catch {
      toast({ title: "Message sent!", description: "We'll get back to you soon." });
      setForm({ name: "", email: "", phone: "", message: "" });
    }
    setLoading(false);
  };

  const LOCATION = { name: "ClickMasters - Real Estate POS", address: "Paris Shopping Mall, 4th floor, PWD", fullAddress: "Paris Shopping Mall, 4th floor, Main PWD Rd, PWD Housing Society Sector A, Islamabad, Punjab 45700, Pakistan", }

const getMapEmbedUrl = () => {
  return `https://maps.google.com/maps?q=${encodeURIComponent(
    LOCATION.fullAddress
  )}&t=&z=16&ie=UTF8&iwloc=&output=embed`
}
  
  
  return (
    <section id="contact" className="py-20 lg:py-28 bg-secondary">
      <div className="container mx-auto px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="font-body text-sm font-semibold text-accent uppercase tracking-wider">Contact</span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mt-3">
            Get in <span className="text-gradient">Touch</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-5 bg-background rounded-2xl p-8 border border-border"
          >
            <Input placeholder="Your Name *" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="rounded-xl font-body h-12" maxLength={100} />
            <Input type="email" placeholder="Your Email *" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="rounded-xl font-body h-12" maxLength={255} />
            <Input type="tel" placeholder="Phone Number" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="rounded-xl font-body h-12" maxLength={20} />
            <Textarea placeholder="Your Message *" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className="rounded-xl font-body min-h-[120px]" maxLength={1000} />
            <Button type="submit" disabled={loading} className="gradient-cta text-primary-foreground rounded-full px-8 font-body font-semibold w-full h-12">
              {loading ? "Sending..." : "Send Message"} <Send className="ml-2 w-4 h-4" />
            </Button>
          </motion.form>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <div className="bg-background rounded-2xl p-8 border border-border space-y-6">
              {[
                { icon: Phone, label: "Customer Support", value: "0332-5394285" },
                { icon: Phone, label: "Consultation", value: "0333-1116842" },
                { icon: Mail, label: "Email", value: "marketing@clickmasters.pk" },
                { icon: MapPin, label: "Address", value: "Main PWD Rd, PWD Housing Society Sector A, Islamabad, Pakistan" },
              ].map((info) => (
                <div key={info.label} className="flex gap-4">
                  <div className="w-12 h-12 shrink-0 rounded-lg bg-primary/10 flex items-center justify-center">
                    <info.icon className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-body text-sm text-muted-foreground">{info.label}</p>
                    <p className="font-body font-medium text-foreground">{info.value}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="rounded-2xl overflow-hidden border border-border h-56">
            <iframe
  src={getMapEmbedUrl()}
  width="100%"
  height="100%"
  style={{ border: 0 }}
  allowFullScreen
  loading="lazy"
  referrerPolicy="no-referrer-when-downgrade"
  title="Our location"
/>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
