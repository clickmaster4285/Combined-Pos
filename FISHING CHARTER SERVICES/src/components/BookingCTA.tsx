import { useState } from "react";
import { MapPin, Mail, Phone } from "lucide-react";

const BookingCTA = () => {
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });

const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();

  try {
    const apiData = {
      name: form.name,
      email: form.email,
      phone: form.phone,
      message: form.message,
    };

    const response = await fetch("/api/contact", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(apiData),
    });

    if (!response.ok) {
      throw new Error("Failed to send message");
    }

    alert("Thanks! We'll be in touch soon.");

    setForm({
      name: "",
      email: "",
      phone: "",
      message: "",
    });
  } catch (error) {
    console.error(error);
    alert("Something went wrong. Please try again.");
  }
};

  const inputClass =
    "w-full bg-foreground/5 backdrop-blur-md border border-foreground/10 rounded-lg px-4 py-3.5 font-body text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:border-[hsl(180_70%_50%)] focus:shadow-[0_0_20px_hsl(180_70%_50%/0.25)] transition-all duration-300";

  return (
    <section id="booking" className="relative py-28 px-6 overflow-hidden">
      <div className="absolute inset-0 gradient-base" />
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at center, hsl(24 100% 50% / 0.12), transparent 55%)",
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-4">
            Ready to Reel in Your Next{" "}
            <span className="text-gradient-flame">Trophy Catch?</span>
          </h2>
          <p className="text-muted-foreground font-body text-lg max-w-xl mx-auto">
            Prefer email or phone? Reach out — we'll plan your perfect fishing
            adventure.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-start">
          {/* Contact Details */}
          <div className="lg:col-span-2 space-y-8">
            <div className="flex items-start gap-4">
              <div className="w-11 h-11 rounded-lg bg-foreground/5 backdrop-blur-md border border-foreground/10 flex items-center justify-center shrink-0">
                <MapPin className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h4 className="font-display text-base font-bold mb-1">
                  Visit Us
                </h4>
                <p className="text-muted-foreground font-body text-sm leading-relaxed">
                  Main PWD Rd, PWD Housing Society Sector A, PWD Society,
                  Islamabad, Punjab 45700, Pakistan
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-11 h-11 rounded-lg bg-foreground/5 backdrop-blur-md border border-foreground/10 flex items-center justify-center shrink-0">
                <Mail className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h4 className="font-display text-base font-bold mb-1">
                  Email Us
                </h4>
                <a
                  href="mailto:sales@clickmasters.pk"
                  className="text-muted-foreground font-body text-sm hover:text-primary transition-colors"
                >
                  sales@clickmasters.pk
                </a>
                <p className="text-muted-foreground/50 font-body text-xs mt-0.5">
                  Customer Support
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-11 h-11 rounded-lg bg-foreground/5 backdrop-blur-md border border-foreground/10 flex items-center justify-center shrink-0">
                <Phone className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h4 className="font-display text-base font-bold mb-1">
                  Call Us
                </h4>
                <a
                  href="tel:+923325394285"
                  className="text-muted-foreground font-body text-sm hover:text-primary transition-colors block"
                >
                  0332-5394285{" "}
                  <span className="text-muted-foreground/50 text-xs">
                    (Consultation)
                  </span>
                </a>
                <a
                  href="tel:+923331116842"
                  className="text-muted-foreground font-body text-sm hover:text-primary transition-colors block mt-1"
                >
                  0333-1116842
                </a>
              </div>
            </div>
          </div>

          {/* Glassmorphism Form */}
          <form
            onSubmit={handleSubmit}
            className="lg:col-span-3 bg-foreground/[0.03] backdrop-blur-xl border border-foreground/10 rounded-2xl p-8 shadow-strong"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
              <input
                type="text"
                placeholder="Your Name"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className={inputClass}
              />
              <input
                type="email"
                placeholder="Email Address"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className={inputClass}
              />
            </div>
            <input
              type="tel"
              placeholder="Contact Number"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              className={`${inputClass} mb-4`}
            />
            <textarea
              placeholder="Tell us about your dream trip..."
              rows={4}
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              className={`${inputClass} mb-6 resize-none`}
            />
            <button
              type="submit"
              className="w-full py-4 rounded-lg font-body font-bold text-lg tracking-wide text-primary-foreground transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_0_30px_hsl(24_100%_50%/0.4)]"
              style={{
                background:
                  "linear-gradient(135deg, hsl(180 60% 45%), hsl(24 80% 55%))",
              }}
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default BookingCTA;
