import { motion } from 'motion/react';
import { Network, Monitor, Shield } from 'lucide-react';
import type { ReactNode } from 'react';

interface Capability {
  id: string;
  icon: ReactNode;
  label: string;
  title: string;
  placeholder: string;
}

const capabilities: Capability[] = [
  {
    id: 'network-assembly',
    icon: <Network className="w-5 h-5" />,
    label: 'Network Assembly',
    title: 'Crew Sourcing & Management',
    placeholder:
      '[INSERT TEXT: Define capacity to source, subcontract, and manage specialized regional production crews.]',
  },
  {
    id: 'technical-direction',
    icon: <Monitor className="w-5 h-5" />,
    label: 'Technical Direction',
    title: 'Hardware & Post Workflows',
    placeholder:
      '[INSERT TEXT: Detail proficiency with high-end hardware ecosystems and post-production workflows.]',
  },
  {
    id: 'ip-insulation',
    icon: <Shield className="w-5 h-5" />,
    label: 'IP Insulation',
    title: 'Legal & Corporate Framework',
    placeholder:
      '[INSERT TEXT: Detail legacy corporate framework data detailing legal protections and turnkey packaging for original properties.]',
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
};

export function CapabilitiesMatrix() {
  return (
    <section
      id="capabilities-matrix"
      className="relative w-full py-24 sm:py-32 lg:py-40"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
        {/* Section heading */}
        <motion.div
          className="mb-16 sm:mb-20"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="font-mono text-[10px] tracking-[0.25em] text-gold uppercase block mb-4">
            Logistical Capabilities
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight text-ivory leading-tight">
            Operational Infrastructure
          </h2>
          <div className="section-divider mt-6" />
        </motion.div>

        {/* Three-column grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
        >
          {capabilities.map((cap) => (
            <motion.article
              key={cap.id}
              className="capability-card flex flex-col"
              variants={cardVariants}
            >
              {/* Icon + label */}
              <div className="flex items-center gap-3 mb-5">
                <div className="flex items-center justify-center w-9 h-9 rounded bg-slate/60 text-gold">
                  {cap.icon}
                </div>
                <span className="font-mono text-[10px] tracking-[0.2em] text-gold uppercase">
                  {cap.label}
                </span>
              </div>

              {/* Title */}
              <h3 className="text-lg font-semibold text-ivory tracking-tight mb-4">
                {cap.title}
              </h3>

              {/* Placeholder text */}
              <p className="font-mono text-xs leading-relaxed text-ivory-muted/70 flex-1">
                {cap.placeholder}
              </p>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
