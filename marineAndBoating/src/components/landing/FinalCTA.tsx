import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { MapPin, Mail, Phone, Send } from "lucide-react";

export default function FinalCTA() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [formData, setFormData] = useState({ name: "", email: "", contact: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitMessage("");

    try {
      console.log("Sending form data:", formData); // Debug log
      const apiData = {
        name: formData.name,
        email: formData.email,
        phone: formData.contact,
        message: formData.message,
      };
      console.log("Sending to API:", apiData); // Debug log
      
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json",
        },
        mode: "cors",
        body: JSON.stringify(apiData),
      });

      console.log("Response status:", response.status); // Debug log
      const responseText = await response.text();
      console.log("Response text:", responseText); // Debug log

      if (response.ok) {
        setSubmitMessage("Thank you for your message! We'll get back to you soon.");
        setFormData({ name: "", email: "", contact: "", message: "" });
      } else {
        let errorMessage = `Failed to send message (${response.status})`;
        try {
          const errorData = JSON.parse(responseText);
          if (errorData.message) {
            errorMessage += `: ${errorData.message}`;
          }
        } catch (e) {
          // If response isn't JSON, use the raw text
          if (responseText) {
            errorMessage += `: ${responseText}`;
          }
        }
        setSubmitMessage(errorMessage);
      }
    } catch (error) {
      console.error("Network Error:", error);
      if (error instanceof TypeError && error.message.includes("Failed to fetch")) {
        setSubmitMessage("CORS error: The contact form cannot be submitted from this domain. Please contact the administrator to enable CORS for this domain, or use the contact form on the main website.");
      } else {
        setSubmitMessage("Network error: Unable to connect to the server. Please check your internet connection.");
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section ref={ref} id="contact" className="relative py-32 overflow-hidden">
      <div className="absolute inset-0 gradient-ocean-radial" />
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 50% 50% at 50% 50%, oklch(0.5 0.14 185 / 12%) 0%, transparent 70%)",
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 40% 40% at 50% 70%, oklch(0.55 0.12 55 / 8%) 0%, transparent 60%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-3xl sm:text-5xl md:text-6xl font-bold leading-tight mb-6">
            Contact <span className="text-gradient-aqua-copper">Us</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-lg mx-auto">
            Prefer email or phone? Reach us directly — we're happy to help with demos, support, or consultations.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            <form onSubmit={handleSubmit} className="glass-panel rounded-2xl p-8 space-y-5 border-glow">
              <h3 className="font-display text-xl font-semibold mb-2">Send us a message</h3>
              <div>
                <label className="text-sm text-muted-foreground mb-1.5 block">Name</label>
                <Input
                  placeholder="Your full name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="bg-background/30 border-[oklch(0.3_0.02_220_/_40%)] focus:border-aqua/50"
                  required
                />
              </div>
              <div>
                <label className="text-sm text-muted-foreground mb-1.5 block">Email</label>
                <Input
                  type="email"
                  placeholder="you@example.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="bg-background/30 border-[oklch(0.3_0.02_220_/_40%)] focus:border-aqua/50"
                  required
                />
              </div>
              <div>
                <label className="text-sm text-muted-foreground mb-1.5 block">Contact Number</label>
                <Input
                  type="tel"
                  placeholder="+92 XXX XXXXXXX"
                  value={formData.contact}
                  onChange={(e) => setFormData({ ...formData, contact: e.target.value })}
                  className="bg-background/30 border-[oklch(0.3_0.02_220_/_40%)] focus:border-aqua/50"
                  required
                />
              </div>
              <div>
                <label className="text-sm text-muted-foreground mb-1.5 block">Message</label>
                <Textarea
                  placeholder="Tell us how we can help..."
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="bg-background/30 border-[oklch(0.3_0.02_220_/_40%)] focus:border-aqua/50 resize-none"
                  required
                />
              </div>
              <Button variant="hero" size="lg" type="submit" className="w-full" disabled={isSubmitting}>
                {isSubmitting ? "Sending..." : "Send Message"}
                <Send className="w-4 h-4 ml-2" />
              </Button>
              {submitMessage && (
                <p className={`text-sm mt-2 ${submitMessage.includes("Thank you") ? "text-green-600" : "text-red-600"}`}>
                  {submitMessage}
                </p>
              )}
            </form>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-8"
          >
            <div className="glass-panel rounded-2xl p-8 border-glow">
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl gradient-aqua-copper flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5 text-primary-foreground" />
                </div>
                <div>
                  <h4 className="font-display font-semibold text-foreground mb-1">Address</h4>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Main PWD Rd, PWD Housing Society Sector A, PWD Society, Islamabad, Punjab 45700, Pakistan
                  </p>
                </div>
              </div>
            </div>

            <div className="glass-panel rounded-2xl p-8 border-glow">
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl gradient-aqua-copper flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5 text-primary-foreground" />
                </div>
                <div>
                  <h4 className="font-display font-semibold text-foreground mb-1">Email</h4>
                  <a href="mailto:sales@clickmasters.pk" className="text-sm text-aqua hover:underline">
                    sales@clickmasters.pk
                  </a>
                </div>
              </div>
            </div>

            <div className="glass-panel rounded-2xl p-8 border-glow">
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl gradient-aqua-copper flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5 text-primary-foreground" />
                </div>
                <div>
                  <h4 className="font-display font-semibold text-foreground mb-1">Customer Support</h4>
                  <a href="tel:+923325394285" className="text-sm text-aqua hover:underline">
                    0332-5394285
                  </a>
                  <h4 className="font-display font-semibold text-foreground mb-1 mt-4">Consultation</h4>
                  <a href="tel:+923331116842" className="text-sm text-aqua hover:underline">
                    0333-1116842
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
