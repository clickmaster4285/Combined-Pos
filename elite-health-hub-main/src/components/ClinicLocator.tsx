import { Zap, Shield, Database, ArrowRight, CheckCircle } from "lucide-react";
import f1 from "@/assets/f1.webp";
import f2 from "@/assets/f2.webp";
import f3 from "@/assets/f3.webp";

const integrations = [
  { 
    name: "AWS Integration", 
    description: "Seamlessly integrate with Amazon Web Services for scalable cloud infrastructure", 
    icon: Database,
    image: f1,
    features: ["Auto-scaling", "Load balancing", "S3 storage"]
  },
  { 
    name: "Microsoft Azure", 
    description: "Enterprise-grade security and compliance with Azure cloud platform", 
    icon: Shield,
    image: f2,
    features: ["Active Directory", "Compliance certified", "Disaster recovery"]
  },
  { 
    name: "Google Cloud", 
    description: "AI-powered analytics and machine learning with Google Cloud services", 
    icon: Zap,
    image: f3,
    features: ["BigQuery", "TensorFlow", "AutoML"]
  },
];

const ClinicLocator = () => (
  <section id="clinics" className="py-20 bg-gray-50">
    <div className="container mx-auto px-4 max-w-7xl">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto mb-16">
        <div className="inline-flex items-center gap-2 bg-primary/10 px-4 py-2 rounded-full mb-4">
          <span className="text-xs font-semibold text-primary uppercase tracking-wider">
            Integrations
          </span>
        </div>
        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
          Connect Your Tech Stack
        </h2>
        <p className="text-lg text-muted-foreground">
          Seamlessly integrate with leading cloud providers and tools to build your perfect workflow.
        </p>
      </div>

      {/* Cards Grid */}
      <div className="grid md:grid-cols-3 gap-8">
        {integrations.map((integration, index) => (
          <div
            key={integration.name}
            className="group bg-white rounded-xl border border-gray-200 hover:border-primary/30 hover:shadow-lg transition-all duration-300 overflow-hidden hover:-translate-y-1"
          >
            {/* Image Section */}
            <div className="relative h-48 overflow-hidden">
              <img 
                src={integration.image} 
                alt={integration.name}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 " />
            </div>
            
            <div className="p-6">
              {/* Icon */}
           
              
              {/* Title & Description */}
              <h3 className="text-xl font-semibold text-foreground mb-2">
                {integration.name}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                {integration.description}
              </p>
              
              {/* Features List */}
              <div className="space-y-2 mb-6">
                {integration.features.map((feature) => (
                  <div key={feature} className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-primary" />
                    <span className="text-sm text-muted-foreground">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
            
            {/* Bottom Border Accent */}
           
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default ClinicLocator;