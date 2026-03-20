import { useRef, useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Briefcase, Heart, Clock, DollarSign, Shield, Zap } from "lucide-react";

interface CareerPathProps {
  icon: string;
  title: string;
  description: string;
  delay: number;
}

const CareerPath = ({ icon, title, description, delay }: CareerPathProps) => {
  const [isVisible, setIsVisible] = useState(false);
  const [isDrawn, setIsDrawn] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            setIsVisible(true);
            setTimeout(() => setIsDrawn(true), 300);
          }, delay);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, [delay]);

  // SVG path for each career type
  const getIconPath = () => {
    switch (icon) {
      case "code":
        return "M8 3L3 8L8 13M16 3L21 8L16 13M14 3L10 13";
      case "brain":
        return "M12 2C8 2 4 6 4 10C4 14 8 18 12 22M12 2C16 2 20 6 20 10C20 14 16 18 12 22M4 12H20M8 6C8 6 10 8 12 8S16 6 16 6";
      case "cloud":
        return "M6 16C3.8 16 2 14.2 2 12C2 9.8 3.8 8 6 8C6.4 6.6 7.6 5.4 9 5C10.4 4.6 12 5.2 13 6.4C13.8 5.8 14.8 5.6 15.8 5.8C17.6 6.2 19 7.8 19 10C19 10.2 19 10.4 18.9 10.6C20.6 11.2 22 12.8 22 14.6C22 17 20 18 18 18H6Z";
      default:
        return "M12 2L2 7L12 12L22 7L12 2ZM2 17L12 22L22 17M2 12L12 17L22 12";
    }
  };

  return (
    <div
      ref={ref}
      className={`relative transition-all duration-700 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
      }`}
    >
      <div className="glass rounded-2xl p-8 h-full hover:shadow-glow-blue transition-all duration-300 group">
        {/* Self-drawing SVG icon */}
        <div className="w-16 h-16 mb-6 relative">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="w-full h-full text-primary"
          >
            <path
              d={getIconPath()}
              className={`transition-all duration-1000 ${
                isDrawn ? "" : ""
              }`}
              style={{
                strokeDasharray: 100,
                strokeDashoffset: isDrawn ? 0 : 100,
                transition: "stroke-dashoffset 2s ease-out",
              }}
            />
          </svg>
          {/* Glow effect */}
          <div className="absolute inset-0 bg-primary/20 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        </div>

        <h3 className="text-xl font-bold text-foreground mb-3">{title}</h3>
        <p className="text-muted-foreground">{description}</p>
      </div>
    </div>
  );
};

interface BenefitProps {
  icon: React.ReactNode;
  title: string;
}

const Benefit = ({ icon, title }: BenefitProps) => (
  <div className="flex items-center gap-3 text-muted-foreground">
    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
      {icon}
    </div>
    <span>{title}</span>
  </div>
);

const CareersSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const careerPaths = [
    {
      icon: "code",
      title: "Software Development",
      description: "Build cutting-edge applications with modern frameworks like React, Next.js, and Node.js.",
    },
    {
      icon: "brain",
      title: "AI & Data Science",
      description: "Shape the future with machine learning, analytics, and intelligent automation solutions.",
    },
    {
      icon: "cloud",
      title: "Cloud & DevOps",
      description: "Design and manage scalable cloud infrastructure on AWS, Azure, and GCP platforms.",
    },
  ];

  const benefits = [
    { icon: <DollarSign className="w-5 h-5" />, title: "Competitive Salary" },
    { icon: <Heart className="w-5 h-5" />, title: "Health Insurance" },
    { icon: <Clock className="w-5 h-5" />, title: "Flexible Work Hours" },
    { icon: <Briefcase className="w-5 h-5" />, title: "Remote Options" },
    { icon: <Zap className="w-5 h-5" />, title: "Learning Budget" },
    { icon: <Shield className="w-5 h-5" />, title: "Job Security" },
  ];

  const scrollToContact = () => {
    const contactSection = document.querySelector("#contact");
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="careers" ref={sectionRef} className="relative py-32 overflow-hidden">
      {/* Background accent */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-destructive/5 rounded-full blur-[150px]" />

      <div className="container mx-auto px-4 relative z-10">
        {/* Section header */}
        <div className={`text-center mb-16 transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-6">
            Join the <span className="gradient-text">OrbitAvanya Team</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Ready to launch your career? Explore opportunities to grow with us in a dynamic, innovative environment.
          </p>
        </div>

        {/* Career paths */}
        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto mb-16">
          {careerPaths.map((path, index) => (
            <CareerPath
              key={path.title}
              icon={path.icon}
              title={path.title}
              description={path.description}
              delay={index * 200}
            />
          ))}
        </div>

        {/* Benefits */}
        <div className={`glass rounded-2xl p-8 md:p-12 max-w-4xl mx-auto transition-all duration-700 delay-500 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <h3 className="text-2xl font-bold text-foreground mb-8 text-center">Why Work With Us</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
            {benefits.map((benefit) => (
              <Benefit key={benefit.title} icon={benefit.icon} title={benefit.title} />
            ))}
          </div>

          <div className="text-center mt-10">
            <Button 
              onClick={scrollToContact}
              className="bg-destructive hover:bg-orbit-red-glow text-destructive-foreground glow-red px-8 py-6 text-lg font-semibold"
            >
              View Open Positions
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CareersSection;
