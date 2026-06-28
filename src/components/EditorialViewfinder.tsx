import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';

const projects = [
  {
    id: 'project-alpha',
    title: 'Project Alpha',
    format: '35MM FILM / ARRIRAW',
    aspectRatio: '2.39:1',
    status: 'IN DEVELOPMENT',
    description: 'A broadcast-ready pilot package exploring the visceral intersection of transmedia storytelling and scalable production methodologies. Designed as a cornerstone for expansive IP incubation.'
  },
  {
    id: 'project-beta',
    title: 'Project Beta',
    format: 'IMAX 65MM / SONY VENICE',
    aspectRatio: '1.43:1',
    status: 'PRE-PRODUCTION',
    description: 'An immersive cinematic experience leveraging proprietary generative models for real-time environment construction. High-fidelity narrative architecture.'
  }
];

export function EditorialViewfinder() {
  const [selectedProject, setSelectedProject] = useState<typeof projects[0] | null>(null);
  const [hoveredProject, setHoveredProject] = useState<string | null>(null);

  return (
    <section className="relative w-full py-40 flex flex-col items-center">
      <div className="w-full flex flex-col items-center gap-24">
        {projects.map((project) => (
          <motion.div 
            key={project.id}
            className="group relative cursor-pointer text-center"
            onHoverStart={() => setHoveredProject(project.id)}
            onHoverEnd={() => setHoveredProject(null)}
            onClick={() => setSelectedProject(project)}
          >
            <motion.h2 
              className="text-[8vw] font-serif tracking-tight text-bone transition-opacity duration-700"
              animate={{ opacity: hoveredProject && hoveredProject !== project.id ? 0.3 : 1 }}
            >
              {project.title}
            </motion.h2>
            <motion.div 
              className="absolute left-1/2 -translate-x-1/2 -bottom-8 font-mono text-[10px] tracking-[0.2em] text-gold"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: hoveredProject === project.id ? 1 : 0, y: hoveredProject === project.id ? 0 : 10 }}
              transition={{ duration: 0.4 }}
            >
              [ EXPLORE ARCHIVE ]
            </motion.div>
          </motion.div>
        ))}
      </div>

      <AnimatePresence>
        {selectedProject && (
          <motion.div 
            className="fixed inset-0 z-50 bg-obsidian flex items-center justify-center overflow-hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          >
            <button 
              onClick={() => setSelectedProject(null)}
              className="absolute top-12 right-12 font-mono text-[10px] tracking-[0.2em] text-gold hover:text-bone transition-colors z-50 mix-blend-difference"
            >
              [ CLOSE VIEWFINDER ]
            </button>

            <div className="relative w-full max-w-[90vw] h-full flex flex-col justify-center">
              <motion.div 
                className="absolute top-1/4 left-12 font-mono text-[10px] tracking-[0.2em] text-bone/50 flex flex-col gap-2"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5, duration: 0.8 }}
              >
                <span>ASPECT RATIO</span>
                <span className="text-gold">{selectedProject.aspectRatio}</span>
              </motion.div>

              <motion.div 
                className="absolute top-1/4 right-12 text-right font-mono text-[10px] tracking-[0.2em] text-bone/50 flex flex-col gap-2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.6, duration: 0.8 }}
              >
                <span>SHOOTING FORMAT</span>
                <span className="text-gold">{selectedProject.format}</span>
              </motion.div>

              <motion.div 
                className="absolute bottom-24 left-1/2 -translate-x-1/2 text-center w-full max-w-[600px] font-serif text-xl leading-relaxed text-bone/80"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7, duration: 0.8 }}
              >
                {selectedProject.description}
              </motion.div>

              <motion.h1 
                className="text-[15vw] leading-none tracking-tighter font-serif text-bone text-center"
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.2, duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
              >
                {selectedProject.title}
              </motion.h1>

              {/* Faint watermark behind */}
              <div className="absolute inset-0 pointer-events-none flex items-center justify-center opacity-[0.03]">
                 <span className="font-serif text-[40vw] leading-none text-bone select-none">{selectedProject.title[0]}</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
