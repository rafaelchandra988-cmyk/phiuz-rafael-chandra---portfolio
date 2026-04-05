import React from "react";
import { Mail, Instagram, Github } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="w-full py-12 px-6 border-t border-white/10 bg-[#000d1a]/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto flex flex-col items-center gap-6">
        <div className="flex flex-col items-center gap-2">
          <h3 className="text-2xl font-bold text-white tracking-tighter">PRC<span className="text-blue-400">.</span></h3>
          <p className="text-white/30 text-sm italic">"Striving for progress, not just perfection."</p>
        </div>
        
        <div className="pt-8 border-t border-white/5 w-full text-center text-white/20 text-[10px] uppercase tracking-[0.2em]">
          © {new Date().getFullYear()} Phiuz Rafael Chandra. All rights reserved.
        </div>
      </div>
    </footer>
  );
};
