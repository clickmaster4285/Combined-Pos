import { motion } from "framer-motion";
import { ArrowRight, Heart, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

const DonationCTA = () => (
  <section id="donate" className="py-20 lg:py-28 relative overflow-hidden">
    {/* Background */}
    <div className="absolute inset-0 gradient-cta" />
    <div className="absolute inset-0">
      <div className="absolute top-0 left-0 w-full h-full opacity-10"
        style={{
          backgroundImage: "radial-gradient(circle at 20% 50%, rgba(255,255,255,0.3) 0%, transparent 50%), radial-gradient(circle at 80% 50%, rgba(255,255,255,0.2) 0%, transparent 50%)"
        }}
      />
    </div>

    <div className="container mx-auto px-4 lg:px-8 relative z-10">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-primary-foreground/10 backdrop-blur-md border border-primary-foreground/15 rounded-3xl p-8 md:p-12 lg:p-16 text-center shadow-2xl"
        >
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ type: "spring", delay: 0.2 }}
            className="w-20 h-20 rounded-full bg-primary-foreground/15 flex items-center justify-center mx-auto mb-8"
          >
            <Heart className="w-10 h-10 text-primary-foreground" />
          </motion.div>

          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-primary-foreground leading-tight">
            Make a Difference Today
          </h2>
          <p className="font-body text-lg lg:text-xl text-primary-foreground/80 mt-5 max-w-xl mx-auto leading-relaxed">
            Your support helps us reach more people and build stronger communities. Every contribution makes an impact.
          </p>

          <div className="grid grid-cols-3 gap-4 max-w-md mx-auto mt-8 mb-10">
            {["$25", "$50", "$100"].map((amount) => (
              <button
                key={amount}
                className="bg-primary-foreground/10 hover:bg-primary-foreground/20 border border-primary-foreground/20 rounded-xl py-3 font-display text-xl font-bold text-primary-foreground transition-all hover:scale-105"
              >
                {amount}
              </button>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-primary-foreground text-primary rounded-full px-10 font-body font-semibold text-base hover:bg-primary-foreground/90 shadow-lg hover:shadow-xl transition-all hover:scale-105">
              Donate Now <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
        <a href="#get-involved">
  <Button
    size="lg"
    variant="outline"
    className="rounded-full px-10 font-body font-semibold text-base 
    border-primary-foreground/30 text-primary-foreground 
    bg-transparent hover:bg-primary-foreground/10 
    focus:bg-transparent active:bg-transparent"
  >
    Get Involved <Sparkles className="ml-2 w-4 h-4" />
  </Button>
</a>
          </div>

          <p className="font-body text-xs text-primary-foreground/50 mt-6">
            All donations are tax-deductible. You'll receive a receipt via email.
          </p>
        </motion.div>
      </div>
    </div>
  </section>
);

export default DonationCTA;
