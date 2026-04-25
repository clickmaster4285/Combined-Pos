import { useState } from "react";
import { Button } from "@/components/ui/button";
import { CheckCircle, User, Mail, Phone, MessageSquare, Calendar, ArrowRight } from "lucide-react";

const AppointmentForm = () => {
  const [submitted, setSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const update = (field: string, value: string) =>
    setForm((f) => ({ ...f, [field]: value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      const response = await fetch("h/api/contact", {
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
      } else {
        alert("Failed to send request. Please try again.");
      }
    } catch (error) {
      alert("An error occurred. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  if (submitted) {
    return (
      <section id="appointment" className="section-padding bg-gradient-to-br from-sky-50 via-white to-blue-50">
        <div className="container mx-auto flex justify-center">
          <div className="glass-card-solid rounded-3xl p-12 text-center max-w-md animate-fade-up shadow-2xl">
            <div className="w-24 h-24 bg-gradient-to-br from-green-400 to-emerald-500 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
              <CheckCircle className="w-12 h-12 text-white" />
            </div>
            <h3 className="text-3xl font-heading font-bold text-foreground mb-3">
              Demo Request Submitted!
            </h3>
            <p className="text-muted-foreground mb-6">
              We'll contact you shortly to schedule your demo.
            </p>
            <div className="flex items-center justify-center gap-2 text-sm text-primary">
              <Calendar className="w-4 h-4" />
              <span>Check your email for confirmation</span>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="appointment" className="section-padding bg-gradient-to-br from-sky-50 via-white to-blue-50 relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary/5 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-500/5 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto relative z-10">
        <div className="text-center max-w-xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 bg-primary/10 backdrop-blur-sm rounded-full px-4 py-1.5 mb-4">
            <span className="text-xs font-semibold text-primary uppercase tracking-wider">Limited Slots Available</span>
          </div>
          <h2 className="mt-3 text-4xl md:text-5xl font-heading font-bold text-foreground mb-4">
            Ready to Transform Your
            <span className="bg-gradient-to-r from-primary to-blue-600 bg-clip-text text-transparent"> Business?</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Book a personalized demo and see how our software can help you achieve more.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="max-w-3xl mx-auto glass-card-solid rounded-3xl p-8 md:p-12 space-y-6 shadow-2xl hover:shadow-3xl transition-all duration-300"
        >
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-2 group">
              <label className="text-sm font-semibold text-foreground flex items-center gap-2">
                <User className="w-4 h-4 text-primary" />
                Full Name
              </label>
              <input
                required
                value={form.name}
                onChange={(e) => update("name", e.target.value)}
                className="w-full rounded-xl border-2 border-border bg-background/50 px-4 py-3.5 text-sm text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all duration-200"
                placeholder="Enter your full name"
              />
            </div>
            <div className="space-y-2 group">
              <label className="text-sm font-semibold text-foreground flex items-center gap-2">
                <Mail className="w-4 h-4 text-primary" />
                Email Address
              </label>
              <input
                required
                type="email"
                value={form.email}
                onChange={(e) => update("email", e.target.value)}
                className="w-full rounded-xl border-2 border-border bg-background/50 px-4 py-3.5 text-sm text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all duration-200"
                placeholder="you@company.com"
              />
            </div>
            <div className="space-y-2 group">
              <label className="text-sm font-semibold text-foreground flex items-center gap-2">
                <Phone className="w-4 h-4 text-primary" />
                Phone Number
              </label>
              <input
                required
                type="tel"
                value={form.phone}
                onChange={(e) => update("phone", e.target.value)}
                className="w-full rounded-xl border-2 border-border bg-background/50 px-4 py-3.5 text-sm text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all duration-200"
                placeholder="+1 (555) 000-0000"
              />
            </div>
            <div className="space-y-2 group">
              <label className="text-sm font-semibold text-foreground flex items-center gap-2">
                <Calendar className="w-4 h-4 text-primary" />
                Preferred Date
              </label>
              <input
                type="date"
                className="w-full rounded-xl border-2 border-border bg-background/50 px-4 py-3.5 text-sm text-foreground focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all duration-200 cursor-pointer"
              />
            </div>
          </div>

          <div className="space-y-2 group">
            <label className="text-sm font-semibold text-foreground flex items-center gap-2">
              <MessageSquare className="w-4 h-4 text-primary" />
              Tell us about your needs
            </label>
            <textarea
              value={form.message}
              onChange={(e) => update("message", e.target.value)}
              rows={5}
              className="w-full rounded-xl border-2 border-border bg-background/50 px-4 py-3.5 text-sm text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all duration-200 resize-none"
              placeholder="What challenges are you looking to solve? What features interest you most?"
            />
          </div>

          <div className="pt-4">
            <Button 
              variant="cta" 
              size="lg" 
              className="w-full group relative overflow-hidden" 
              type="submit"
              disabled={isLoading}
            >
              <span className="relative z-10 flex items-center justify-center gap-2">
                {isLoading ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                    Sending Request...
                  </>
                ) : (
                  <>
                    Book Your Free Demo
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </span>
            </Button>
          </div>

          <p className="text-xs text-center text-muted-foreground mt-4">
            By submitting this form, you agree to our terms and privacy policy. We'll never share your information.
          </p>
        </form>

        {/* Trust indicators */}
        <div className="max-w-3xl mx-auto mt-8 flex flex-wrap justify-center gap-6 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
            <span>No credit card required</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
            <span>30-minute personalized demo</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
            <span>Free consultation included</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AppointmentForm;