import React, { useEffect, useState } from "react";
import { motion } from "motion/react";

const Bubble = ({ delay }: any) => {
  const [x, setX] = useState(0);
  
  useEffect(() => {
    setX(Math.random() * 100);
  }, []);

  return (
    <motion.div
      initial={{ y: "110vh", opacity: 0 }}
      animate={{ 
        y: "-10vh", 
        opacity: [0, 0.5, 0.5, 0],
        x: [x + "%", (x + (Math.random() * 10 - 5)) + "%"]
      }}
      transition={{ 
        duration: 10 + Math.random() * 10, 
        repeat: Infinity, 
        delay,
        ease: "linear"
      }}
      className="absolute w-4 h-4 bg-white/20 rounded-full blur-[1px]"
    />
  );
};

export const OceanBackground = () => {
  const [bubbles, setBubbles] = useState<number[]>([]);

  useEffect(() => {
    setBubbles(Array.from({ length: 25 }, (_, i) => i * 0.4));
  }, []);

  return (
    <div className="fixed inset-0 -z-10 bg-[#000814] overflow-hidden">
      {/* Deep Ocean Gradient with more color depth */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_-20%,#003566_0%,#001d3d_40%,#000814_100%)]" />
      
      {/* Bioluminescent Light Rays */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-0 left-1/4 w-[2px] h-full bg-gradient-to-b from-cyan-400/50 to-transparent rotate-[15deg] blur-sm animate-[pulse_4s_infinite]" />
        <div className="absolute top-0 left-1/2 w-[1px] h-full bg-gradient-to-b from-blue-400/40 to-transparent -rotate-[10deg] blur-sm animate-[pulse_6s_infinite]" />
        <div className="absolute top-0 right-1/4 w-[3px] h-full bg-gradient-to-b from-teal-400/30 to-transparent rotate-[5deg] blur-sm animate-[pulse_5s_infinite]" />
      </div>

      {/* Layered Waves with Different Colors */}
      <div className="absolute bottom-0 left-0 w-full h-full pointer-events-none">
        {/* Back Wave - Deep Teal */}
        <motion.div 
          animate={{ x: ["-2%", "2%", "-2%"] }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-0 w-[200%] h-64 opacity-20"
        >
          <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="w-full h-full fill-teal-500">
            <path d="M0,0V46.29c47.79,22.2,103.59,32.17,158,28,70.36-5.37,136.33-33.31,206.8-37.5C438.64,32.43,512.34,53.67,583,72.05c69.27,18,138.3,24.88,209.4,13.08,36.15-6,69.85-17.84,104.45-29.34C989.49,25,1113-14.29,1200,52.47V0Z" />
          </svg>
        </motion.div>

        {/* Middle Wave - Cyan Glow */}
        <motion.div 
          animate={{ x: ["2%", "-2%", "2%"] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-0 w-[200%] h-48 opacity-30"
        >
          <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="w-full h-full fill-cyan-400">
            <path d="M0,0V15.81C13,36.92,27.64,56.86,47.69,72.05,99.41,111.27,165,111,224.58,91.58c31.15-10.15,60.09-26.07,89.67-39.8,40.92-19,84.73-46,130.83-49.67,36.26-2.85,70.9,9.42,98.6,31.56,31.77,25.39,62.32,62,103.63,73,40.44,10.79,81.35-6.69,119.13-24.28s75.16-39,116.92-43.05c59.73-5.85,113.28,22.88,168.9,38.84,30.2,8.66,59,6.17,87.09-7.5V0Z" />
          </svg>
        </motion.div>

        {/* Front Wave - Bright Blue */}
        <motion.div 
          animate={{ x: ["-1%", "1%", "-1%"] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-0 w-[200%] h-32 opacity-40"
        >
          <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="w-full h-full fill-blue-500">
            <path d="M0,0V5.63C149.93,59,314.09,71.32,475.83,42.57c43-7.64,84.23-20.12,127.61-26.46,59-8.63,112.48,12.24,165.56,35.4C827.93,77.22,886,95.24,951.2,90c86.53-7,172.46-45.71,248.8-84.81V0Z" />
          </svg>
        </motion.div>
      </div>

      {/* Floating Bubbles */}
      {bubbles.map((delay, i) => (
        <Bubble key={i} delay={delay} />
      ))}
    </div>
  );
};
