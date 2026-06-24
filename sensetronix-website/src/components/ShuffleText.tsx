import { useEffect, useState, useRef } from "react";
import { motion, useInView } from "framer-motion";

const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()_+";

export function ShuffleText({ 
  text, 
  className,
  delay = 0 
}: { 
  text: string; 
  className?: string;
  delay?: number;
}) {
  const [displayText, setDisplayText] = useState("");
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  
  useEffect(() => {
    if (!isInView) return;

    let timeout: NodeJS.Timeout;
    
    timeout = setTimeout(() => {
      let iteration = 0;
      const maxIterations = text.length;
      
      const interval = setInterval(() => {
        setDisplayText((prev) => 
          text
            .split("")
            .map((char, index) => {
              if (char === " ") return " ";
              if (index < iteration) {
                return text[index];
              }
              return CHARS[Math.floor(Math.random() * CHARS.length)];
            })
            .join("")
        );
        
        if (iteration >= maxIterations) {
          clearInterval(interval);
          setDisplayText(text); // Ensure precise ending
        }
        
        iteration += 1 / 3;
      }, 30);
      
      return () => clearInterval(interval);
    }, delay * 1000);

    return () => clearTimeout(timeout);
  }, [text, isInView, delay]);

  return (
    <motion.span 
      ref={ref}
      className={className} 
      initial={{ opacity: 0 }} 
      animate={isInView ? { opacity: 1 } : { opacity: 0 }}
    >
      {displayText}
    </motion.span>
  );
}
