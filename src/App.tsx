import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { OceanBackground } from "./components/OceanBackground";
import { Navbar } from "./components/Navbar";
import { Home } from "./components/Home";
import { Portfolio } from "./components/Portfolio";
import { Footer } from "./components/Footer";
import { motion, AnimatePresence } from "motion/react";

export default function App() {
  return (
    <Router>
      <div className="min-h-screen text-white selection:bg-blue-500/30 selection:text-blue-200">
        <OceanBackground />
        <Navbar />
        
        <main className="relative z-10">
          <AnimatePresence mode="wait">
            <Routes>
              <Route path="/" element={
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5 }}
                >
                  <Home />
                </motion.div>
              } />
              <Route path="/portfolio" element={
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5 }}
                >
                  <Portfolio />
                </motion.div>
              } />
            </Routes>
          </AnimatePresence>
        </main>

        <Footer />
      </div>
    </Router>
  );
}
