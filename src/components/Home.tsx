import React from "react";
import { motion } from "motion/react";
import { ArrowRight, Award, GraduationCap, Ship, Mail, Instagram, Github, Send, MessageSquare } from "lucide-react";
import { Link } from "react-router-dom";

export const Home = () => {
  return (
    <div className="pt-24 pb-12 px-6 max-w-7xl mx-auto flex flex-col gap-32">
      {/* Hero Section */}
      <section className="min-h-[70vh] flex flex-col justify-center items-start gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ 
            opacity: 1, 
            y: 0,
            rotate: [0, 0.5, -0.5, 0]
          }}
          transition={{ 
            duration: 0.8,
            rotate: { duration: 6, repeat: Infinity, ease: "easeInOut" }
          }}
          className="flex flex-col gap-4"
        >
          <span className="text-cyan-400 font-mono text-sm tracking-widest uppercase drop-shadow-[0_0_8px_rgba(34,211,238,0.5)]">Currently Studying at SMAK Frateran Surabaya</span>
          <h1 className="text-6xl md:text-8xl font-bold text-white tracking-tighter leading-tight">
            Phiuz Rafael <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-400 to-emerald-400 drop-shadow-2xl">Chandra</span>
          </h1>
          <p className="text-xl md:text-2xl text-white/70 italic font-light">
            "Striving for progress, not just perfection."
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
          className="flex gap-4 mt-8"
        >
          <Link to="/portfolio" className="px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white rounded-full font-bold flex items-center gap-2 transition-all hover:scale-105 shadow-[0_0_20px_rgba(6,182,212,0.3)]">
            View Portfolio <ArrowRight size={20} />
          </Link>
          <a href="#contact" className="px-8 py-4 bg-white/5 hover:bg-white/10 text-white border border-white/10 rounded-full font-bold transition-all hover:scale-105 backdrop-blur-sm">
            Get in Touch
          </a>
        </motion.div>
      </section>

      {/* About Section */}
      <section className="grid md:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          animate={{
            y: [0, -10, 0],
          }}
          transition={{
            y: { duration: 5, repeat: Infinity, ease: "easeInOut" }
          }}
          className="relative flex justify-center items-center"
        >
          {/* Decorative Glows */}
          <div className="absolute w-64 h-64 bg-blue-400/20 rounded-full blur-3xl animate-pulse" />
          <div className="absolute w-48 h-48 bg-cyan-300/10 rounded-full blur-2xl animate-bounce" style={{ animationDuration: '3s' }} />

          {/* Cute Profile Container */}
          <motion.div 
            whileHover={{ scale: 1.05, rotate: 2 }}
            className="relative w-72 h-72 md:w-80 md:h-80"
          >
            {/* Floating Bubbles around Profile */}
            {[...Array(5)].map((_, i) => (
              <motion.div
                key={i}
                animate={{ 
                  y: [0, -20, 0],
                  x: [0, Math.sin(i) * 10, 0]
                }}
                transition={{ 
                  duration: 3 + i, 
                  repeat: Infinity, 
                  ease: "easeInOut" 
                }}
                className="absolute z-20 text-2xl"
                style={{ 
                  top: `${Math.random() * 80}%`, 
                  left: `${Math.random() * 80}%` 
                }}
              >
                {['🫧', '✨', '🌊', '⭐', '🎈'][i]}
              </motion.div>
            ))}

            {/* Main Avatar Frame */}
            <div className="w-full h-full rounded-[40px] border-4 border-white/20 overflow-hidden bg-gradient-to-br from-blue-600/20 to-cyan-400/20 backdrop-blur-xl shadow-2xl relative group">
              <img 
                src="/uploads/profil.jpeg" 
                alt="Phiuz Rafael Chandra" 
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover grayscale-[0.2] group-hover:grayscale-0 transition-all duration-500"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = "https://picsum.photos/seed/phiuz/800/800";
                }}
              />
              
              {/* Cute Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-blue-900/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-center pb-6">
                <span className="text-white font-bold tracking-widest text-sm bg-blue-500/50 px-4 py-1 rounded-full backdrop-blur-md">
                  HI THERE! 👋
                </span>
              </div>
            </div>

            {/* Decorative Border Ring */}
            <div className="absolute -inset-4 border border-white/10 rounded-[50px] -z-10 animate-[spin_10s_linear_infinite]" />
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="flex flex-col gap-6"
        >
          <h2 className="text-4xl font-bold text-white">About Me</h2>
          <div className="text-white/70 leading-relaxed space-y-4 text-lg">
            <p>
              Saya adalah seorang individu yang komunikatif, mandiri, dan memiliki dedikasi tinggi terhadap kualitas kerja. 
              Saya percaya bahwa komunikasi yang baik adalah jembatan utama dalam keberhasilan sebuah kolaborasi.
            </p>
            <p>
              Dengan pembawaan yang mudah bergaul, saya mampu menyampaikan ide dengan jelas sekaligus membangun hubungan profesional yang positif.
              Fokus saya adalah terus berkembang dan memberikan kontribusi nyata melalui kemampuan interpersonal dan manajerial yang saya miliki.
            </p>
          </div>
        </motion.div>
      </section>

      {/* Experience Section */}
      <section className="flex flex-col gap-12">
        <h2 className="text-4xl font-bold text-white text-center">Experience</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            {
              title: "Semifinalist – Creafest UI 202X",
              icon: <Award className="text-blue-400" />,
              desc: "National level creative competition."
            },
            {
              title: "Finalist – Logistics Engineering Competition",
              icon: <Ship className="text-cyan-400" />,
              desc: "UISI 202X competition."
            },
            {
              title: "On track to graduate with Honors",
              icon: <GraduationCap className="text-white" />,
              desc: "Cum Laude academic excellence."
            }
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              whileHover={{ y: -10 }}
              className="p-8 bg-white/5 border border-white/10 rounded-3xl backdrop-blur-sm hover:border-blue-500/50 transition-all group"
            >
              <div className="mb-4 p-3 bg-white/5 rounded-2xl w-fit group-hover:scale-110 transition-transform">
                {item.icon}
              </div>
              <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
              <p className="text-white/50 text-sm">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="flex flex-col gap-16 py-12">
        <div className="text-center space-y-4">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-5xl font-bold text-white"
          >
            Let's <span className="text-cyan-400">Connect</span>
          </motion.h2>
          <p className="text-white/50 max-w-2xl mx-auto">
            Whether you have a question or just want to say hi, my inbox is always open!
          </p>
        </div>

        <div className="flex flex-col md:flex-row justify-center items-center gap-8 max-w-4xl mx-auto w-full">
          {[
            { 
              label: "Email", 
              value: "rafaelchandra988@gmail.com", 
              icon: <Mail size={24} />, 
              href: "mailto:rafaelchandra988@gmail.com",
              color: "from-blue-500 to-cyan-500"
            },
            { 
              label: "Instagram", 
              value: "@phiuz_rafael", 
              icon: <Instagram size={24} />, 
              href: "https://instagram.com/phiuz_rafael",
              color: "from-purple-500 to-pink-500"
            },
            { 
              label: "GitHub", 
              value: "phiuz-rafael", 
              icon: <Github size={24} />, 
              href: "https://github.com",
              color: "from-gray-700 to-gray-900"
            }
          ].map((item, i) => (
            <motion.a
              key={i}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -10, scale: 1.05 }}
              className="flex-1 p-8 bg-white/5 border border-white/10 rounded-[40px] backdrop-blur-md flex flex-col items-center text-center gap-6 group hover:border-blue-500/50 transition-all min-w-[280px]"
            >
              <div className={`p-5 rounded-3xl bg-gradient-to-br ${item.color} text-white shadow-xl group-hover:scale-110 group-hover:rotate-6 transition-all duration-500`}>
                {item.icon}
              </div>
              <div className="space-y-2">
                <p className="text-xs font-mono text-white/40 uppercase tracking-widest">{item.label}</p>
                <p className="text-lg font-bold text-white group-hover:text-cyan-400 transition-colors">{item.value}</p>
              </div>
              
              <div className="mt-2 px-4 py-2 bg-white/5 rounded-full text-[10px] font-bold text-white/30 group-hover:text-white/60 transition-colors uppercase tracking-tighter">
                Click to visit
              </div>
            </motion.a>
          ))}
        </div>
      </section>
    </div>
  );
};

