import { useState, useEffect } from "react";

interface GlitchTextProps {
  text: string;
  className?: string;
  delay?: number;
}

const GlitchText = ({ text, className = "", delay = 0 }: GlitchTextProps) => {
  const [displayText, setDisplayText] = useState("");
  const [isGlitching, setIsGlitching] = useState(false);
  const [showCursor, setShowCursor] = useState(true);

  useEffect(() => {
    const startAnimation = setTimeout(() => {
      let currentIndex = 0;
      const glitchChars = "!@#$%^&*()_+-=[]{}|;:,.<>?/~`";
      
      const typeInterval = setInterval(() => {
        if (currentIndex < text.length) {
          // Add glitch effect
          setIsGlitching(true);
          
          // Show random character briefly
          const randomChar = glitchChars[Math.floor(Math.random() * glitchChars.length)];
          setDisplayText(text.slice(0, currentIndex) + randomChar);
          
          // Then show correct character
          setTimeout(() => {
            setDisplayText(text.slice(0, currentIndex + 1));
            setIsGlitching(false);
          }, 50);
          
          currentIndex++;
        } else {
          clearInterval(typeInterval);
          setShowCursor(false);
        }
      }, 80);

      return () => clearInterval(typeInterval);
    }, delay);

    return () => clearTimeout(startAnimation);
  }, [text, delay]);

  // Cursor blink
  useEffect(() => {
    if (showCursor) {
      const blinkInterval = setInterval(() => {
        setShowCursor((prev) => !prev);
      }, 500);
      return () => clearInterval(blinkInterval);
    }
  }, []);

  return (
    <span className={`${className} ${isGlitching ? "animate-glitch" : ""}`}>
      {displayText}
      {displayText.length < text.length && (
        <span className={`inline-block w-[3px] h-[1em] bg-primary ml-1 ${showCursor ? "opacity-100" : "opacity-0"}`} />
      )}
    </span>
  );
};

export default GlitchText;
