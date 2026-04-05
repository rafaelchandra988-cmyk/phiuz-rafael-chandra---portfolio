import React from "react";
import { motion } from "motion/react";
import { CheckCircle2, UserCheck, Zap, ShieldCheck } from "lucide-react";

interface Project {
  id: number;
  title: string;
  description: string;
  image_url: string | null;
}

export const Portfolio = () => {
  const projects: Project[] = [
    {
      id: 1,
      title: "Semifinalist – Creafest UI 202X",
      description: "Focused on creative problem-solving and innovation at a national level.",
      image_url: "/uploads/bisnis.jpeg"
    },
    {
      id: 2,
      title: "Finalist – Logistics Engineering Competition, UISI 202X",
      description: "Demonstrated strategic thinking and analytical skills in logistics and operations.",
      image_url: "/uploads/log.jpeg"
    },
    {
      id: 3,
      title: "On track to graduate with Honors (Cum Laude)",
      description: "Recognized for consistent academic excellence and dedication to learning.",
      image_url: "/uploads/cumlaude.jpeg"
    }
  ];

  const skills = [
    { name: "Pandai berbicara (Communication Skills)", icon: <Zap />, desc: "Mampu menyampaikan ide secara jelas dan mudah dipahami." },
    { name: "Mandiri (Independence)", icon: <UserCheck />, desc: "Mampu mengatur waktu dan menyelesaikan pekerjaan dengan inisiatif sendiri." },
    { name: "Tanggung jawab (Responsibility)", icon: <ShieldCheck />, desc: "Selalu berusaha menyelesaikan tugas dengan baik dan tepat waktu." },
    { name: "Bisa diandalkan (Dependable/Reliable)", icon: <CheckCircle2 />, desc: "Pribadi yang dapat dipercaya dalam menjalankan tugas." },
  ];

  return (
    <div className="pt-24 pb-24 px-6 max-w-7xl mx-auto flex flex-col gap-24">
      {/* Skills Section */}
      <section className="flex flex-col gap-12">
        <h2 className="text-4xl font-bold text-white text-center">My Skills</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {skills.map((skill, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -5, scale: 1.02 }}
              className="p-6 bg-white/5 border border-white/10 rounded-3xl backdrop-blur-sm hover:border-blue-500/50 transition-all group"
            >
              <div className="mb-4 p-3 bg-blue-500/20 rounded-2xl w-fit text-blue-400 group-hover:scale-110 transition-transform">
                {skill.icon}
              </div>
              <h3 className="text-lg font-bold text-white mb-2">{skill.name}</h3>
              <p className="text-white/50 text-sm">{skill.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Projects Section */}
      <section className="flex flex-col gap-12">
        <div className="flex justify-between items-center">
          <h2 className="text-4xl font-bold text-white">Project Section</h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group bg-white/5 border border-white/10 rounded-3xl overflow-hidden hover:border-blue-500/50 transition-all flex flex-col"
            >
              <div className="aspect-video bg-[#000d1a] relative overflow-hidden">
                {project.image_url ? (
                  <img 
                    src={project.image_url} 
                    alt={project.title} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = `https://picsum.photos/seed/${project.id}/800/450`;
                    }}
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-white/10">
                    <Ship size={64} />
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-[#001b3a] to-transparent opacity-60" />
              </div>
              <div className="p-6 flex flex-col gap-2">
                <h3 className="text-xl font-bold text-white group-hover:text-blue-400 transition-colors">{project.title}</h3>
                <p className="text-white/50 text-sm leading-relaxed">{project.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
};

const Ship = ({ size, className }: { size: number, className?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M2 21c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1 .6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1" />
    <path d="M19.38 20A11.6 11.6 0 0 0 21 14l-9-4-9 4c0 2.26 1.5 4.8 1.62 6" />
    <path d="M12 4v6" />
    <path d="M12 4 8 6" />
    <path d="M12 4l4 2" />
  </svg>
);
