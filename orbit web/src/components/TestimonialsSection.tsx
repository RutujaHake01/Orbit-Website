import { useState, useEffect, useRef } from "react";
import { Quote, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

interface Testimonial {
  quote: string;
  author: string;
  role: string;
  company?: string;
}

const testimonials: Testimonial[] = [
  {
    quote: "OrbitAvanya Tech transformed our educational institution with their comprehensive digital solution. The seamless implementation and ongoing support have exceeded our expectations.",
    author: "Pankaj Pandey",
    role: "Director",
    company: "Educational Institution",
  },
  {
    quote: "We reduced operational costs by 30% while improving service delivery. Their team's expertise in cloud solutions and AI integration is truly remarkable.",
    author: "Samir Khatri",
    role: "Operations Head",
    company: "Logistics Company",
  },
  {
    quote: "The ISO-certified processes ensured our project was delivered on time with zero security incidents. Their commitment to quality is evident in everything they do.",
    author: "Farukh Ali",
    role: "CTO",
    company: "Fintech Startup",
  },
];

const TestimonialsSection = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const goToNext = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
    setTimeout(() => setIsAnimating(false), 500);
  };

  const goToPrev = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
    setTimeout(() => setIsAnimating(false), 500);
  };

  // Auto-advance testimonials
  useEffect(() => {
    const interval = setInterval(goToNext, 6000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="testimonials" ref={sectionRef} className="relative py-32 overflow-hidden">
      <div className="container mx-auto px-4">
        {/* Section header */}
        <div className={`text-center mb-16 transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-6">
            What Our <span className="gradient-text">Clients Say</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Real stories from partners who've experienced our commitment to excellence.
          </p>
        </div>

        {/* Testimonials carousel */}
        <div className="relative max-w-4xl mx-auto">
          {/* Cards container */}
          <div className="relative h-[400px] md:h-[320px]">
            {testimonials.map((testimonial, index) => {
              const isActive = index === activeIndex;
              const isPrev = index === (activeIndex - 1 + testimonials.length) % testimonials.length;
              const isNext = index === (activeIndex + 1) % testimonials.length;

              return (
                <div
                  key={index}
                  className={`absolute inset-0 transition-all duration-500 ${
                    isActive
                      ? "opacity-100 translate-x-0 scale-100 z-20"
                      : isPrev
                      ? "opacity-30 -translate-x-8 scale-95 z-10"
                      : isNext
                      ? "opacity-30 translate-x-8 scale-95 z-10"
                      : "opacity-0 scale-90 z-0"
                  }`}
                >
                  <div className="relative glass rounded-3xl p-8 md:p-12 h-full">
                    {/* Morphing blob background for active card */}
                    {isActive && (
                      <div 
                        className="absolute inset-0 rounded-3xl overflow-hidden -z-10"
                      >
                        <div 
                          className="absolute top-0 left-0 w-[300px] h-[300px] bg-primary/10 rounded-full blur-[80px] morph-blob"
                          style={{ animationDelay: "-2s" }}
                        />
                        <div 
                          className="absolute bottom-0 right-0 w-[250px] h-[250px] bg-destructive/5 rounded-full blur-[80px] morph-blob"
                          style={{ animationDelay: "-4s" }}
                        />
                      </div>
                    )}

                    {/* Quote icon */}
                    <div className="absolute top-6 right-6 md:top-8 md:right-8">
                      <Quote className="w-12 h-12 text-primary/20" />
                    </div>

                    {/* Content */}
                    <div className="flex flex-col justify-between h-full">
                      <p className="text-lg md:text-xl text-foreground leading-relaxed mb-8 italic">
                        "{testimonial.quote}"
                      </p>

                      <div className="flex items-center gap-4">
                        {/* Avatar placeholder */}
                        <div className="w-14 h-14 rounded-full bg-gradient-to-br from-primary to-destructive flex items-center justify-center text-xl font-bold text-foreground">
                          {testimonial.author.charAt(0)}
                        </div>
                        <div>
                          <div className="font-semibold text-foreground">{testimonial.author}</div>
                          <div className="text-sm text-muted-foreground">
                            {testimonial.role}
                            {testimonial.company && `, ${testimonial.company}`}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <Button
              variant="ghost"
              size="icon"
              onClick={goToPrev}
              className="rounded-full hover:bg-primary/20 hover:text-primary"
            >
              <ChevronLeft className="w-6 h-6" />
            </Button>

            {/* Dots */}
            <div className="flex gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => {
                    if (!isAnimating) {
                      setIsAnimating(true);
                      setActiveIndex(index);
                      setTimeout(() => setIsAnimating(false), 500);
                    }
                  }}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    index === activeIndex
                      ? "bg-primary w-8"
                      : "bg-muted-foreground/30 hover:bg-muted-foreground/50"
                  }`}
                />
              ))}
            </div>

            <Button
              variant="ghost"
              size="icon"
              onClick={goToNext}
              className="rounded-full hover:bg-primary/20 hover:text-primary"
            >
              <ChevronRight className="w-6 h-6" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
