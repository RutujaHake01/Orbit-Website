import { useState, useEffect } from "react";
import { Menu, X, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import logo from "@/assets/logo.png";

// ==========================================
// --- TRANSPARENCY & COLOR CONFIGURATION ---
// ==========================================
// To change transparency, adjust the number after the slash (e.g., /90 = 90% opacity).
// Common Tailwind opacity values: 0, 10, 20, 30, 40, 50, 60, 70, 80, 90, 95, 100

// 1. Main Navbar Background
const NAVBAR_BG = "bg-gradient-to-r from-black/90 to-orbit-navy-deep/30 backdrop-blur-md border border-primary/20";

// 2. Mobile Dropdown Menu Background
const MOBILE_MENU_BG = "bg-gradient-to-b from-black/95 to-orbit-navy-deep/95 backdrop-blur-md border border-primary/20";
// ==========================================

const menuItems = [
  { label: "What We Do", href: "#services" },
  { label: "Industries", href: "#case-studies" },
  { label: "Who We Are", href: "#certifications" },
  { label: "Resources", href: "#testimonials" },
  { label: "Join Our Team", href: "#careers" },
  { label: "Gallery", href: "#gallery" },
];

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [logoLoaded, setLogoLoaded] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    // Trigger logo reveal animation
    const timer = setTimeout(() => setLogoLoaded(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setIsOpen(false);
  };

  return (
    <>
      {/* Top Bar */}
      <div className="fixed top-0 left-0 right-0 z-50 bg-orbit-navy-deep/90 backdrop-blur-sm border-b border-primary/10">
        <div className="container mx-auto px-4 py-2 flex justify-between items-center text-sm">
          <div className="flex items-center gap-4 text-muted-foreground">
            <span className="hidden sm:inline">ISO Certified</span>
            <span className="hidden sm:inline">|</span>
            <span>Government Registered</span>
          </div>
          <a 
            href="tel:+917021950643" 
            className="flex items-center gap-2 text-primary hover:text-orbit-blue-glow transition-colors"
          >
            <Phone className="w-4 h-4" />
            <span>+91 7021950643</span>
          </a>
        </div>
      </div>

      {/* Main Navigation */}
      <nav
        className={`fixed top-10 left-0 right-0 z-40 transition-all duration-500 ${
          isScrolled ? "py-2" : "py-4"
        }`}
      >
        <div className="container mx-auto px-4">
          <div
            className={`rounded-2xl px-6 py-4 flex items-center justify-between gap-4 transition-all duration-500 ${NAVBAR_BG} ${
              isScrolled ? "shadow-glow-blue" : ""
            }`}
          >
            {/* Logo */}
            <a 
              href="#" 
              className={`flex items-center gap-3 transition-all duration-700 flex-shrink-0 ${
                logoLoaded ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-4"
              }`}
            >
              <img 
                src={logo} 
                alt="OrbitAvanya Tech LLP" 
                className="h-10 w-auto"
              />
            </a>

            {/* Desktop Menu & Search */}
            <div className="hidden lg:flex items-center gap-4 xl:gap-8">
              <div className="flex items-center gap-4 xl:gap-6">
                {menuItems.map((item) => (
                  <button
                    key={item.label}
                    onClick={() => scrollToSection(item.href)}
                    className="text-foreground/80 hover:text-primary link-underline transition-colors text-sm font-medium whitespace-nowrap"
                  >
                    {item.label}
                  </button>
                ))}
              </div>

              {/* CTA Button */}
              <Button 
                className="bg-destructive hover:bg-orbit-red-glow text-destructive-foreground glow-red font-semibold flex-shrink-0"
                onClick={() => scrollToSection("#contact")}
              >
                GET STARTED
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="lg:hidden text-foreground p-2 flex-shrink-0"
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <div
          className={`lg:hidden absolute top-full left-0 right-0 px-4 mt-2 transition-all duration-300 ${
            isOpen ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4 pointer-events-none"
          }`}
        >
          <div className={`rounded-2xl p-6 space-y-4 ${MOBILE_MENU_BG}`}>
            {menuItems.map((item) => (
              <button
                key={item.label}
                onClick={() => scrollToSection(item.href)}
                className="block w-full text-left text-foreground/80 hover:text-primary transition-colors py-2 text-lg"
              >
                {item.label}
              </button>
            ))}
            <Button 
              className="w-full bg-destructive hover:bg-orbit-red-glow text-destructive-foreground glow-red font-semibold mt-4"
              onClick={() => scrollToSection("#contact")}
            >
              GET STARTED
            </Button>
          </div>
        </div>
      </nav>
    </>
  );
};

export default Navigation;