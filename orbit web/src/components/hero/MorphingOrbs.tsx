const MorphingOrbs = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none -z-5">
      {/* Blue orb - top left */}
      <div 
        className="absolute -top-40 -left-40 w-[500px] h-[500px] bg-orbit-blue/20 rounded-full blur-[100px] morph-blob"
        style={{ animationDelay: "0s" }}
      />
      
      {/* Red orb - bottom right */}
      <div 
        className="absolute -bottom-40 -right-40 w-[400px] h-[400px] bg-orbit-red/15 rounded-full blur-[100px] morph-blob"
        style={{ animationDelay: "-4s" }}
      />
      
      {/* Small blue orb - center right */}
      <div 
        className="absolute top-1/2 right-20 w-[200px] h-[200px] bg-orbit-blue/10 rounded-full blur-[80px] morph-blob"
        style={{ animationDelay: "-2s" }}
      />
      
      {/* Subtle red accent - top right */}
      <div 
        className="absolute -top-20 right-1/4 w-[300px] h-[300px] bg-orbit-red/10 rounded-full blur-[120px] morph-blob"
        style={{ animationDelay: "-6s" }}
      />
    </div>
  );
};

export default MorphingOrbs;
