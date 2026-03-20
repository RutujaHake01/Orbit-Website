import { useState, useRef, useEffect } from "react";
import { Play, X } from "lucide-react";

interface GalleryItem {
  type: "image" | "video";
  src: string;
  thumbnail?: string;
  title: string;
  category: string;
}

// Placeholder gallery items - replace with actual content
const galleryItems: GalleryItem[] = [
  { type: "image", src: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=800", title: "Team Collaboration", category: "Culture" },
  { type: "image", src: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=800", title: "Modern Office", category: "Workspace" },
  { type: "image", src: "https://images.unsplash.com/photo-1531482615713-2afd69097998?w=800", title: "Strategy Session", category: "Projects" },
  { type: "video", src: "https://www.w3schools.com/html/mov_bbb.mp4", thumbnail: "https://images.unsplash.com/photo-1551434678-e076c223a692?w=800", title: "Product Demo", category: "Projects" },
  { type: "image", src: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800", title: "Team Meeting", category: "Culture" },
  { type: "image", src: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800", title: "Data Analytics", category: "Projects" },
];

const categories = ["All", "Culture", "Workspace", "Projects"];

const GallerySection = () => {
  const [filter, setFilter] = useState("All");
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);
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

  const filteredItems = filter === "All" 
    ? galleryItems 
    : galleryItems.filter(item => item.category === filter);

  return (
    <section id="gallery" ref={sectionRef} className="relative py-32 overflow-hidden">
      <div className="container mx-auto px-4">
        {/* Section header */}
        <div className={`text-center mb-12 transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-6">
            Our <span className="gradient-text">Gallery</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A glimpse into our work, culture, and the spaces where innovation happens.
          </p>
        </div>

        {/* Filter buttons */}
        <div className={`flex flex-wrap justify-center gap-4 mb-12 transition-all duration-700 delay-200 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setFilter(category)}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                filter === category
                  ? "bg-primary text-primary-foreground shadow-glow-blue"
                  : "glass hover:bg-primary/20"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Gallery grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {filteredItems.map((item, index) => (
            <div
              key={`${item.title}-${index}`}
              className={`group relative overflow-hidden rounded-2xl cursor-pointer transition-all duration-700 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
              }`}
              style={{ transitionDelay: `${300 + index * 100}ms` }}
              onClick={() => setSelectedItem(item)}
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={item.type === "video" ? item.thumbnail : item.src}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-orbit-navy-deep/90 via-orbit-navy-deep/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <span className="text-xs uppercase tracking-wider text-primary font-medium">
                    {item.category}
                  </span>
                  <h3 className="text-lg font-bold text-foreground mt-1">{item.title}</h3>
                </div>
              </div>

              {/* Video play icon */}
              {item.type === "video" && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-16 h-16 rounded-full bg-destructive/90 flex items-center justify-center group-hover:scale-110 transition-transform duration-300 glow-red">
                    <Play className="w-8 h-8 text-foreground ml-1" />
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {selectedItem && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center bg-orbit-navy-deep/95 backdrop-blur-sm animate-fade-in"
          onClick={() => setSelectedItem(null)}
        >
          <button 
            className="absolute top-6 right-6 p-2 rounded-full glass hover:bg-destructive/20 transition-colors"
            onClick={() => setSelectedItem(null)}
          >
            <X className="w-6 h-6" />
          </button>

          <div 
            className="max-w-5xl max-h-[90vh] mx-4 animate-scale-in"
            onClick={(e) => e.stopPropagation()}
          >
            {selectedItem.type === "image" ? (
              <img
                src={selectedItem.src}
                alt={selectedItem.title}
                className="max-w-full max-h-[80vh] rounded-2xl object-contain"
              />
            ) : (
              <video
                src={selectedItem.src}
                controls
                autoPlay
                className="max-w-full max-h-[80vh] rounded-2xl"
              />
            )}
            <div className="mt-4 text-center">
              <span className="text-xs uppercase tracking-wider text-primary font-medium">
                {selectedItem.category}
              </span>
              <h3 className="text-xl font-bold text-foreground mt-1">{selectedItem.title}</h3>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default GallerySection;
