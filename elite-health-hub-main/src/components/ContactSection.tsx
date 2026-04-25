import { MapPin, Mail, Phone, Copy } from "lucide-react";
import { toast } from "sonner";

const copyText = (text: string) => {
  navigator.clipboard.writeText(text);
  toast.success("Copied to clipboard!");
};

const contacts = [
  { icon: MapPin, label: "Office Address", value: "Main PWD Rd, Islamabad, Punjab, Pakistan" },
  { icon: Mail, label: "Marketing Email", value: "marketing@clickmasters.pk" },
  { icon: Mail, label: "Support Email", value: "info@clickmasters.pk" },
  { icon: Phone, label: "24/7 Support", value: "+92 332-5394285" },
];

const ContactSection = () => (
  <section id="contact" className="section-padding bg-navy relative overflow-hidden">
    <div className="absolute inset-0 opacity-5">
      <div
        className="w-full h-full"
        style={{
          backgroundImage:
            "radial-gradient(circle, hsl(221 83% 53% / 0.4) 1px, transparent 1px)",
          backgroundSize: "30px 30px",
        }}
      />
    </div>

    <div className="relative container mx-auto">
      <div className="text-center max-w-xl mx-auto mb-16">
        <span className="text-sm font-semibold text-cyan uppercase tracking-wider">Contact Us</span>
        <h2 className="mt-3 text-3xl md:text-4xl font-heading font-bold text-navy-foreground">
          Get In Touch
        </h2>
        <p className="mt-4 text-sky-mist/70">
          Have questions? We'd love to hear from you. Reach out to us through any of these channels.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {contacts.map((c, idx) => (
          <div
            key={c.label + c.value}
            className="group relative flex flex-col items-center text-center p-6 rounded-2xl border border-primary/20 bg-primary/5 backdrop-blur-sm hover:border-cyan/30 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
          >
            {/* Icon */}
            <div className="w-14 h-14 rounded-xl bg-cyan/10 flex items-center justify-center mb-4 group-hover:bg-cyan/20 transition-all duration-300 group-hover:scale-110">
              <c.icon className="w-6 h-6 text-cyan" />
            </div>
            
            {/* Content */}
            <div className="flex-1">
              <p className="text-xs text-sky-mist/60 uppercase tracking-wider mb-2">{c.label}</p>
              <p className="text-navy-foreground font-medium text-sm break-words">{c.value}</p>
            </div>
            
            {/* Copy Button */}
            <button
              onClick={() => copyText(c.value)}
              className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity p-1.5 rounded-lg hover:bg-primary/10"
              aria-label="Copy to clipboard"
            >
              <Copy className="w-3.5 h-3.5 text-sky-mist/60 hover:text-cyan transition-colors" />
            </button>
          </div>
        ))}
      </div>

      {/* Additional Contact Info */}
      <div className="mt-12 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/5 border border-primary/20">
          <Phone className="w-4 h-4 text-cyan" />
          <span className="text-sm text-sky-mist/70">Sales Inquiries: </span>
          <a href="tel:+923331116842" className="text-navy-foreground font-medium hover:text-cyan transition-colors">
            +92 333-1116842
          </a>
        </div>
      </div>
    </div>
  </section>
);

export default ContactSection;