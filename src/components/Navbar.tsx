import React from "react";
import { Link, useLocation } from "react-router-dom";
import { motion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const Navbar = () => {
  const location = useLocation();

  const navItems = [
    { name: "Home", path: "/" },
    { name: "Portfolio", path: "/portfolio" },
    { name: "Contact", path: "#contact" },
  ];

  return (
    <nav className="fixed top-0 left-0 w-full z-50 px-6 py-4 flex justify-between items-center backdrop-blur-md bg-[#001b3a]/40 border-b border-white/10">
      <Link to="/" className="text-2xl font-bold text-white tracking-tighter hover:scale-105 transition-transform">
        PRC<span className="text-blue-400">.</span>
      </Link>
      
      <div className="flex gap-8">
        {navItems.map((item) => (
          item.path.startsWith("#") ? (
            <a
              key={item.name}
              href={item.path}
              onClick={(e) => {
                e.preventDefault();
                document.getElementById(item.path.substring(1))?.scrollIntoView({ behavior: "smooth" });
              }}
              className="relative text-sm font-medium transition-colors hover:text-blue-400 text-white/70"
            >
              {item.name}
            </a>
          ) : (
            <Link
              key={item.name}
              to={item.path}
              className={cn(
                "relative text-sm font-medium transition-colors hover:text-blue-400",
                location.pathname === item.path ? "text-blue-400" : "text-white/70"
              )}
            >
              {item.name}
              {location.pathname === item.path && (
                <motion.div
                  layoutId="nav-underline"
                  className="absolute -bottom-1 left-0 w-full h-0.5 bg-blue-400"
                />
              )}
            </Link>
          )
        ))}
      </div>
    </nav>
  );
};
