import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, ArrowRight, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const NewsletterSection = () => {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubmitted(true);
      setEmail("");
    }
  };

  return (
    <section className="py-16 lg:py-20 bg-surface">
      <div className="container mx-auto px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto bg-background rounded-3xl p-8 md:p-12 border border-border shadow-sm"
        >
          <div className="text-center">
            <div className="w-14 h-14 rounded-2xl gradient-cta flex items-center justify-center mx-auto mb-6">
              <Mail className="w-7 h-7 text-primary-foreground" />
            </div>
            <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground">
              Stay Connected With Our <span className="text-gradient">Community</span>
            </h2>
            <p className="font-body text-muted-foreground mt-3 max-w-md mx-auto">
              Get updates on our programs, impact stories, volunteer opportunities, and upcoming events delivered to your inbox.
            </p>
          </div>

          {submitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex flex-col items-center gap-3 mt-8"
            >
              <CheckCircle className="w-12 h-12 text-primary" />
              <p className="font-display text-lg font-semibold text-foreground">Thank you for subscribing!</p>
              <p className="font-body text-sm text-muted-foreground">We'll keep you updated on our community impact.</p>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 mt-8 max-w-lg mx-auto">
              <Input
                type="email"
                placeholder="Enter your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="rounded-full font-body h-12 flex-1"
                maxLength={255}
                required
              />
              <Button type="submit" className="gradient-cta text-primary-foreground rounded-full px-6 font-body font-semibold h-12 shrink-0">
                Subscribe <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </form>
          )}

          <p className="font-body text-xs text-muted-foreground text-center mt-4">
            We respect your privacy. Unsubscribe anytime.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default NewsletterSection;
