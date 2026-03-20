import { useState, Suspense, useRef } from "react";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import GlitchText from "./hero/GlitchText";
import AnimatedCounter from "./hero/AnimatedCounter";

// 3D Imports
import { Canvas, useFrame } from "@react-three/fiber";
import { useTexture, Stars } from "@react-three/drei";
import * as THREE from "three";

// ==========================================
// --- TRANSPARENCY & COLOR CONFIGURATION ---
// ==========================================
const SEARCHBAR_BG = "bg-gradient-to-r from-black/90 to-orbit-navy-deep/100 backdrop-blur-md border border-primary/20";
// ==========================================

/**
 * 3D Interactive Earth Component - Dark, Zoomed, Realistic
 */
const InteractiveEarth = () => {
  const groupRef = useRef<THREE.Group>(null);
  const earthRef = useRef<THREE.Mesh>(null);
  const cloudsRef = useRef<THREE.Mesh>(null);

  // Load high-res textures
  const [colorMap, normalMap, specularMap, cloudsMap, nightMap] = useTexture([
    "https://unpkg.com/three-globe/example/img/earth-blue-marble.jpg",
    "https://unpkg.com/three-globe/example/img/earth-topology.png",
    "https://unpkg.com/three-globe/example/img/earth-water.png",
    "https://raw.githubusercontent.com/mrdoob/three.js/master/examples/textures/planets/earth_clouds_1024.png",
    "https://unpkg.com/three-globe/example/img/earth-night.jpg"
  ]);

  useFrame(({ pointer, clock }) => {
    const elapsedTime = clock.getElapsedTime();

    // 1. Extremely slow, realistic rotation
    if (earthRef.current) earthRef.current.rotation.y = elapsedTime * 0.005;
    if (cloudsRef.current) cloudsRef.current.rotation.y = elapsedTime * 0.007;

    // 2. Parallax orientation based on cursor (subtle)
    if (groupRef.current) {
      // Base rotation to show a good mix of cities
      const baseRotationX = 0.3;
      const baseRotationY = 3.5; 
      
      const targetX = pointer.x * 0.1; 
      const targetY = pointer.y * 0.1; 

      groupRef.current.rotation.y += ((baseRotationY + targetX) - groupRef.current.rotation.y) * 0.02;
      groupRef.current.rotation.x += ((baseRotationX - targetY) - groupRef.current.rotation.x) * 0.02;
    }
  });

  return (
    // Massive zoom and shifted to the bottom right corner
    <group ref={groupRef} position={[2, -2.5, -2]}>
      
      {/* Base Earth */}
      <mesh ref={earthRef}>
        <sphereGeometry args={[4.5, 64, 64]} />
        <meshStandardMaterial
          map={colorMap}
          normalMap={normalMap}
          roughnessMap={specularMap}
          roughness={0.8} 
          metalness={0.05} 
          emissiveMap={nightMap}
          emissive={new THREE.Color(0xffeedd)} 
          emissiveIntensity={1.8} 
          color="#888888" 
        />
      </mesh>
      
      {/* Very faint atmospheric edge */}
      <mesh>
        <sphereGeometry args={[4.55, 64, 64]} />
        <meshPhongMaterial
          color="#0a1e3f"
          transparent={true}
          opacity={0.15}
          blending={THREE.AdditiveBlending}
          side={THREE.BackSide}
          depthWrite={false}
        />
      </mesh>

      {/* Cloud Layer - Darkened */}
      <mesh ref={cloudsRef}>
        <sphereGeometry args={[4.53, 64, 64]} />
        <meshStandardMaterial
          map={cloudsMap}
          transparent={true}
          opacity={0.15} 
          blending={THREE.AdditiveBlending}
          depthWrite={false}
          color="#aaaaaa" 
        />
      </mesh>
    </group>
  );
};

const HeroSection = () => {
  const [searchQuery, setSearchQuery] = useState("");
  // State to toggle between Video and 3D Parallax modes
  const [is3DMode, setIs3DMode] = useState(true);

  const stats = [
    { end: 24, suffix: "+", label: "Projects Delivered" },
    { end: 30, suffix: "%", label: "Cost Reduction" },
    { end: 96, suffix: "%", label: "Success Rate" },
    { end: 100, suffix: "%", label: "Security Compliance" },
  ];

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const contactSection = document.querySelector("#contact");
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-32 pb-20 bg-[#020408]">
      
      {/* --- BACKGROUND LAYER (z-0) --- */}
      {is3DMode ? (
        /* 1A. Interactive 3D Background */
        <div className="absolute inset-0 w-full h-full z-0 cursor-move">
          <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
            <color attach="background" args={['#010204']} />
            <ambientLight intensity={0.02} color="#ffffff" /> 
            <directionalLight position={[-5, 3, 5]} intensity={0.15} color="#4466aa" />
            <Stars radius={150} depth={50} count={2000} factor={2} saturation={0} fade speed={0.5} />
            <Suspense fallback={null}>
              <InteractiveEarth />
            </Suspense>
          </Canvas>
        </div>
      ) : (
        /* 1B. Original Video Background */
        <div className="absolute inset-0 w-full h-full z-0">
          <video
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover"
          >
            <source src="/1851190-uhd_3840_2160_25fps.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        </div>
      )}

      {/* --- OVERLAY LAYER (z-10) --- */}
      {is3DMode ? (
        /* 3D specific overlays */
        <>
          <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.6)_100%)] z-10" />
          <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-[#020408] via-transparent to-transparent z-10" />
        </>
      ) : (
        /* Video specific overlay */
        <div className="absolute inset-0 pointer-events-none bg-black/10 bg-gradient-to-b from-transparent to-black/60 z-10" />
      )}

      {/* --- CONTENT LAYER (z-20) --- */}
      <div className="container mx-auto px-4 relative z-20 pointer-events-none flex flex-col items-center justify-center h-full w-full">
        
        {/* Toggle Switch UI */}
        <div className="absolute top-0 right-4 pointer-events-auto flex items-center gap-3 bg-black/40 backdrop-blur-md px-4 py-2 rounded-full border border-primary/20">
          <Label htmlFor="mode-toggle" className="text-xs text-muted-foreground font-medium cursor-pointer">
            Video
          </Label>
          <Switch 
            id="mode-toggle" 
            checked={is3DMode} 
            onCheckedChange={setIs3DMode} 
          />
          <Label htmlFor="mode-toggle" className="text-xs text-primary font-medium cursor-pointer">
            3D Parallax
          </Label>
        </div>

        {/* Hero Content */}
        <div className="max-w-4xl w-full text-center mb-16 pointer-events-auto mt-12 md:mt-0">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
            <GlitchText 
              text="AI-Powered Digital" 
              className="block text-foreground drop-shadow-2xl"
              delay={500}
            />
            <GlitchText 
              text="Transformation" 
              className="block gradient-text mt-2 drop-shadow-2xl"
              delay={1500}
            />
          </h1>

          <p 
            className="text-lg md:text-xl font-medium text-muted-foreground/90 mb-12 animate-slide-in-up [text-shadow:_0_2px_15px_rgb(0_0_0_/_100%)]" 
            style={{ animationDelay: "2s" }}
          >
            Empowering businesses with intelligent automation and cutting-edge technology solutions.
          </p>

          <form 
            onSubmit={handleSearch}
            className="relative max-w-2xl mx-auto animate-slide-in-up"
            style={{ animationDelay: "2.5s" }}
          >
            <div className={`${SEARCHBAR_BG} rounded-2xl p-2 shadow-2xl float`}>
              <div className="flex items-center gap-2">
                <div className="flex-1 relative">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <Input
                    type="text"
                    placeholder="How can we help your business?"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-12 pr-4 py-6 bg-transparent border-0 text-foreground placeholder:text-muted-foreground focus-visible:ring-0 focus-visible:ring-offset-0 text-lg pointer-events-auto"
                  />
                </div>
                <Button 
                  type="submit"
                  className="bg-destructive hover:bg-orbit-red-glow text-destructive-foreground glow-red px-8 py-6 text-lg font-semibold pointer-events-auto"
                >
                  Explore
                </Button>
              </div>
            </div>
          </form>
        </div>

        <div 
          className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl w-full mx-auto mt-20 pointer-events-auto"
          style={{ animationDelay: "3s" }}
        >
          {stats.map((stat) => (
            <AnimatedCounter
              key={stat.label}
              end={stat.end}
              suffix={stat.suffix}
              label={stat.label}
            />
          ))}
        </div>
      </div>

      {/* Scroll indicator (z-20) */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce z-20 pointer-events-none">
        <div className="w-6 h-10 border-2 border-primary/30 rounded-full flex items-start justify-center p-2">
          <div className="w-1 h-2 bg-primary/80 rounded-full animate-pulse" />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;