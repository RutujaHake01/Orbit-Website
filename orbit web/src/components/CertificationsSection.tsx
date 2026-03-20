import { useRef, useState, useEffect } from "react";
import { Award, ShieldCheck, FileCheck, Rocket, Building, Store } from "lucide-react";

interface CertBadgeProps {
  icon: React.ReactNode;
  title: string;
  subtitle?: string;
  delay: number;
}

const CertBadge = ({ icon, title, subtitle, delay }: CertBadgeProps) => {
  const [isVisible, setIsVisible] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setIsVisible(true), delay);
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

  return (
    <div
      ref={ref}
      className={`relative transition-all duration-700 ${
        isVisible ? "opacity-100 scale-100" : "opacity-0 scale-75"
      }`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* 3D Metallic coin effect */}
      <div
        className={`relative w-32 h-32 md:w-40 md:h-40 rounded-full transition-all duration-500 metallic-shine cursor-pointer ${
          isHovered ? "scale-110" : ""
        }`}
        style={{
          background: "linear-gradient(145deg, hsl(var(--secondary)) 0%, hsl(var(--orbit-navy-deep)) 100%)",
          boxShadow: isHovered 
            ? "0 20px 40px hsl(var(--orbit-blue) / 0.3), inset 0 2px 0 hsl(var(--foreground) / 0.1)"
            : "0 10px 20px hsl(var(--orbit-navy-deep) / 0.5), inset 0 2px 0 hsl(var(--foreground) / 0.05)",
          transform: isHovered ? "rotateY(15deg) rotateX(-5deg)" : "rotateY(0) rotateX(0)",
          transformStyle: "preserve-3d",
        }}
      >
        {/* Inner ring */}
        <div 
          className="absolute inset-2 rounded-full border-2 border-primary/30 flex flex-col items-center justify-center p-4"
          style={{
            background: "linear-gradient(180deg, hsl(var(--orbit-navy) / 0.5) 0%, hsl(var(--orbit-navy-deep) / 0.8) 100%)",
          }}
        >
          <div className={`w-8 h-8 md:w-10 md:h-10 text-primary mb-2 transition-all duration-300 ${isHovered ? "scale-110" : ""}`}>
            {icon}
          </div>
          <div className="text-center">
            <div className="text-xs md:text-sm font-bold text-foreground leading-tight">{title}</div>
            {subtitle && (
              <div className="text-[10px] md:text-xs text-muted-foreground mt-1">{subtitle}</div>
            )}
          </div>
        </div>

        {/* Shine effect on hover */}
        <div 
          className={`absolute inset-0 rounded-full pointer-events-none transition-opacity duration-500 ${
            isHovered ? "opacity-100" : "opacity-0"
          }`}
          style={{
            background: "linear-gradient(135deg, transparent 40%, hsl(var(--foreground) / 0.1) 50%, transparent 60%)",
          }}
        />
      </div>
    </div>
  );
};

interface MetricProps {
  value: string;
  label: string;
  delay: number;
}

const Metric = ({ value, label, delay }: MetricProps) => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setIsVisible(true), delay);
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

  return (
    <div
      ref={ref}
      className={`text-center transition-all duration-700 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      }`}
    >
      <div className="text-3xl md:text-4xl font-bold gradient-text mb-2">{value}</div>
      <div className="text-sm text-muted-foreground">{label}</div>
    </div>
  );
};

const CertificationsSection = () => {
  const certifications = [
    { icon: <Award className="w-full h-full" />, title: "ISO 9001:2015", subtitle: "Quality Management" },
    { icon: <ShieldCheck className="w-full h-full" />, title: "ISO 27001", subtitle: "Information Security" },
    { icon: <FileCheck className="w-full h-full" />, title: "ISO 22301", subtitle: "Business Continuity" },
    { icon: <Rocket className="w-full h-full" />, title: "Startup India", subtitle: "DIPP197590" },
    { icon: <Building className="w-full h-full" />, title: "MSME Udyam", subtitle: "Registered" },
    { icon: <Store className="w-full h-full" />, title: "GeM", subtitle: "Registered Seller" },
  ];

  const metrics = [
    { value: "96%", label: "Sprint Acceptance Rate" },
    { value: "100%", label: "Security Incident-Free" },
    { value: "24/7", label: "Support Availability" },
  ];

  return (
    <section id="certifications" className="relative py-32 overflow-hidden">
      {/* Background accent */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[150px]" />

      <div className="container mx-auto px-4 relative z-10">
        {/* Section header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-6">
            Recognition & <span className="gradient-text">Certifications</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Trusted, certified, and committed to excellence in every project we deliver.
          </p>
        </div>

        {/* Certifications grid */}
        <div className="flex flex-wrap justify-center gap-8 md:gap-12 mb-20">
          {certifications.map((cert, index) => (
            <CertBadge
              key={cert.title}
              icon={cert.icon}
              title={cert.title}
              subtitle={cert.subtitle}
              delay={index * 100}
            />
          ))}
        </div>

        {/* Achievement metrics */}
        <div className="glass rounded-2xl p-8 md:p-12 max-w-4xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8">
            {metrics.map((metric, index) => (
              <Metric
                key={metric.label}
                value={metric.value}
                label={metric.label}
                delay={index * 150}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CertificationsSection;
