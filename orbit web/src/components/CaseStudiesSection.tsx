import { useRef, useState, useEffect } from "react";
import { GraduationCap, Building2, Truck, Shield } from "lucide-react";

interface CaseStudyProps {
  icon: React.ReactNode;
  category: string;
  title: string;
  metric: string;
  metricLabel: string;
  index: number;
}

const CaseStudy = ({ icon, category, title, metric, metricLabel, index }: CaseStudyProps) => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, []);

  const isEven = index % 2 === 0;

  return (
    <div
      ref={ref}
      className={`relative flex items-center gap-8 transition-all duration-700 ${
        isVisible 
          ? `opacity-100 ${isEven ? "translate-x-0" : "translate-x-0"}` 
          : `opacity-0 ${isEven ? "-translate-x-12" : "translate-x-12"}`
      }`}
      style={{ transitionDelay: `${index * 150}ms` }}
    >
      {/* Connection dot on the thread */}
      <div 
        className={`absolute left-1/2 -translate-x-1/2 w-4 h-4 rounded-full transition-all duration-500 ${
          isVisible ? "scale-100" : "scale-0"
        }`}
        style={{
          background: `linear-gradient(135deg, hsl(var(--orbit-blue)) ${100 - index * 25}%, hsl(var(--orbit-red)) ${index * 25}%)`,
          boxShadow: isVisible ? `0 0 20px hsl(var(--orbit-blue) / 0.5)` : "none",
        }}
      />

      {/* Card */}
      <div 
        className={`flex-1 glass rounded-2xl p-6 md:p-8 hover:shadow-glow-blue transition-all duration-300 ${
          isEven ? "mr-auto md:mr-[52%]" : "ml-auto md:ml-[52%]"
        }`}
      >
        <div className="flex items-start gap-4">
          <div 
            className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
            style={{
              background: `linear-gradient(135deg, hsl(var(--orbit-blue) / 0.2) 0%, hsl(var(--orbit-red) / 0.2) 100%)`,
            }}
          >
            <div className="w-6 h-6 text-primary">{icon}</div>
          </div>
          
          <div className="flex-1">
            <span className="text-xs uppercase tracking-wider text-primary font-medium">
              {category}
            </span>
            <h3 className="text-lg md:text-xl font-bold text-foreground mt-1 mb-3">
              {title}
            </h3>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl md:text-4xl font-bold gradient-text">{metric}</span>
              <span className="text-muted-foreground text-sm">{metricLabel}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const CaseStudiesSection = () => {
  const [scrollProgress, setScrollProgress] = useState(0);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (sectionRef.current) {
        const rect = sectionRef.current.getBoundingClientRect();
        const sectionHeight = sectionRef.current.offsetHeight;
        const viewportHeight = window.innerHeight;
        
        // Calculate progress based on how much of the section is visible
        const progress = Math.max(0, Math.min(1, 
          (viewportHeight - rect.top) / (sectionHeight + viewportHeight)
        ));
        
        setScrollProgress(progress);
      }
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const caseStudies = [
    {
      icon: <GraduationCap className="w-full h-full" />,
      category: "EdTech",
      title: "Educational Institution Digital Transformation",
      metric: "40%",
      metricLabel: "reduction in admin overhead",
    },
    {
      icon: <Building2 className="w-full h-full" />,
      category: "Government",
      title: "e-Office System Implementation",
      metric: "60%",
      metricLabel: "faster file processing",
    },
    {
      icon: <Truck className="w-full h-full" />,
      category: "Logistics",
      title: "Operations Optimization Platform",
      metric: "30%",
      metricLabel: "cost reduction achieved",
    },
    {
      icon: <Shield className="w-full h-full" />,
      category: "Fintech",
      title: "Secure Payment Integration",
      metric: "100%",
      metricLabel: "security compliance",
    },
  ];

  return (
    <section id="case-studies" ref={sectionRef} className="relative py-32 overflow-hidden">
      <div className="container mx-auto px-4">
        {/* Section header */}
        <div className="text-center mb-20">
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-6">
            Our <span className="gradient-text">Impact</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Real results from real partnerships. See how we've transformed businesses across industries.
          </p>
        </div>

        {/* Scrollytelling container */}
        <div className="relative max-w-4xl mx-auto">
          {/* The glowing thread */}
          <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-px">
            {/* Background line */}
            <div className="absolute inset-0 bg-primary/20" />
            
            {/* Animated progress line */}
            <div 
              className="absolute top-0 left-0 w-full transition-all duration-100"
              style={{
                height: `${scrollProgress * 100}%`,
                background: `linear-gradient(180deg, hsl(var(--orbit-blue)) 0%, hsl(var(--orbit-red)) 100%)`,
                boxShadow: `0 0 20px hsl(var(--orbit-blue) / 0.5)`,
              }}
            />
          </div>

          {/* Case studies */}
          <div className="space-y-16 py-8">
            {caseStudies.map((study, index) => (
              <CaseStudy
                key={study.title}
                icon={study.icon}
                category={study.category}
                title={study.title}
                metric={study.metric}
                metricLabel={study.metricLabel}
                index={index}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CaseStudiesSection;
