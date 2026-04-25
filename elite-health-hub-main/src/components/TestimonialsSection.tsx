import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, Star, BadgeCheck, Quote } from "lucide-react";

const testimonials = [
  { 
    name: "Ayesha Malik", 
    role: "Clinic Director",
    location: "Karachi, Pakistan",
    text: "This software transformed our operations completely. We've increased efficiency by 300% and reduced costs significantly.", 
    rating: 5 
  },
  { 
    name: "Rashid Khan", 
    role: "Healthcare Administrator",
    location: "Lahore, Pakistan",
    text: "Outstanding customer support and reliable platform. The analytics features have been game-changing for our decision making.", 
    rating: 5 
  },
  { 
    name: "Maria Santos", 
    role: "Practice Manager",
    location: "Manila, Philippines",
    text: "Easy to implement and user-friendly interface. Our team was up and running within days. Highly recommended!", 
    rating: 5 
  },
  { 
    name: "Ahmed Raza", 
    role: "Operations Head",
    location: "Dubai, UAE",
    text: "The automation features saved us countless hours. It's like having an extra team member working 24/7.", 
    rating: 5 
  },
];

const TestimonialsSection = () => {
  const [idx, setIdx] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const prev = () => {
    setIdx((i) => (i === 0 ? testimonials.length - 1 : i - 1));
    setIsAutoPlaying(false);
  };

  const next = () => {
    setIdx((i) => (i === testimonials.length - 1 ? 0 : i + 1));
    setIsAutoPlaying(false);
  };

  // Auto-slide every 5 seconds
  useEffect(() => {
    if (!isAutoPlaying) return;
    
    const interval = setInterval(() => {
      setIdx((i) => (i === testimonials.length - 1 ? 0 : i + 1));
    }, 5000);

    return () => clearInterval(interval);
  }, [isAutoPlaying]);

  // Reset auto-play after manual interaction (10 seconds of inactivity)
  useEffect(() => {
    if (!isAutoPlaying) {
      const timer = setTimeout(() => {
        setIsAutoPlaying(true);
      }, 10000);
      return () => clearTimeout(timer);
    }
  }, [isAutoPlaying]);

  const t = testimonials[idx];

  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4 max-w-5xl">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 bg-gray-100 px-4 py-2 rounded-full mb-4">
            <span className="text-xs font-semibold text-gray-700 uppercase tracking-wider">
              Testimonials
            </span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            What Our Clients Say
          </h2>
          <p className="text-lg text-gray-500">
            Trusted by healthcare professionals worldwide
          </p>
        </div>

        {/* Testimonial Card */}
        <div className="relative">
         

          {/* Main Content */}
          <div className="bg-white rounded-2xl border border-gray-100 p-10 md:p-12 relative z-10 shadow-sm">
            {/* Rating Stars */}
            <div className="flex justify-center gap-1.5 mb-8">
              {Array.from({ length: t.rating }).map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
              ))}
            </div>

            {/* Testimonial Text */}
            <p className="text-xl md:text-2xl text-gray-700 leading-relaxed text-center mb-8">
              "{t.text}"
            </p>

            {/* Author Info */}
            <div className="text-center">
              <div className="flex items-center justify-center gap-2 mb-1">
                <span className="font-semibold text-gray-900 text-lg">{t.name}</span>
                <BadgeCheck className="w-5 h-5 text-blue-500" />
              </div>
              <p className="text-sm text-gray-500">
                {t.role} • {t.location}
              </p>
            </div>
          </div>

          {/* Bottom Navigation Bar */}
          <div className="mt-8 flex items-center justify-center gap-6">
            {/* Previous Button */}
            <button 
              onClick={prev} 
              className="w-10 h-10 rounded-full border border-gray-200 bg-white flex items-center justify-center hover:bg-gray-50 hover:border-gray-300 transition-all shadow-sm"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="w-5 h-5 text-gray-600" />
            </button>

        

            {/* Next Button */}
            <button 
              onClick={next} 
              className="w-10 h-10 rounded-full border border-gray-200 bg-white flex items-center justify-center hover:bg-gray-50 hover:border-gray-300 transition-all shadow-sm"
              aria-label="Next testimonial"
            >
              <ChevronRight className="w-5 h-5 text-gray-600" />
            </button>
          </div>

          {/* Navigation Dots */}
          <div className="flex justify-center gap-2 mt-6">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => {
                  setIdx(i);
                  setIsAutoPlaying(false);
                }}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  i === idx 
                    ? "w-8 bg-gray-800" 
                    : "w-1.5 bg-gray-300 hover:bg-gray-400"
                }`}
                aria-label={`Go to testimonial ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;