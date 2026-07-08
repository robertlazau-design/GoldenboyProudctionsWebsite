import { motion } from 'motion/react';

interface CaseStudy {
  id: string;
  index: string;
  focus: string;
  videoPlaceholder: string;
  tagPlaceholder: string;
}

const caseStudies: CaseStudy[] = [
  {
    id: 'case-team-management',
    index: '01',
    focus: 'Team / Media Management',
    videoPlaceholder:
      '[INSERT 16:9 VIDEO EMBED: Focus on Team/Media Management]',
    tagPlaceholder:
      '[INSERT 50-WORD SYNOPSIS: Define the specific logistical problem solved and the scale of the subcontracted network utilized.]',
  },
  {
    id: 'case-episodic-production',
    index: '02',
    focus: 'Episodic / Complex Production Foundation',
    videoPlaceholder:
      '[INSERT 16:9 VIDEO EMBED: Focus on Episodic/Complex Production Foundation]',
    tagPlaceholder:
      '[INSERT 50-WORD SYNOPSIS: Detail the timeline execution, budget parameters, and final deliverable metrics.]',
  },
  {
    id: 'case-consulting-advisory',
    index: '03',
    focus: 'Consulting / Creative Advisory',
    videoPlaceholder:
      '[INSERT 16:9 VIDEO EMBED: Focus on Consulting/Creative Advisory]',
    tagPlaceholder:
      '[INSERT 50-WORD SYNOPSIS: Quantify the brand elevation and strategic implementation provided to the client.]',
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.18,
    },
  },
};

const moduleVariants = {
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.75,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
};

export function CaseStudyGrid() {
  return (
    <section
      id="operational-history"
      className="relative w-full py-24 sm:py-32 lg:py-40 bg-navy-light"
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
            Operational History
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight text-ivory leading-tight">
            Case Studies
          </h2>
          <div className="section-divider mt-6" />
        </motion.div>

        {/* Three-module grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
        >
          {caseStudies.map((study) => (
            <motion.article
              key={study.id}
              className="case-study-module flex flex-col"
              variants={moduleVariants}
            >
              {/* 16:9 Video Container */}
              <div className="video-container-16x9">
                <div className="video-placeholder">
                  <span className="max-w-xs text-[10px]">
                    {study.videoPlaceholder}
                  </span>
                </div>

                {/* Index badge */}
                <div className="absolute top-3 left-3 z-10">
                  <span className="font-mono text-[10px] tracking-[0.15em] text-gold bg-navy/80 backdrop-blur-sm px-2 py-1 rounded-sm">
                    {study.index}
                  </span>
                </div>
              </div>

              {/* Typography block */}
              <div className="p-6 flex flex-col flex-1">
                {/* Focus label */}
                <span className="font-mono text-[10px] tracking-[0.2em] text-gold uppercase mb-3">
                  {study.focus}
                </span>

                {/* Data tag placeholder */}
                <p className="font-mono text-xs leading-relaxed text-ivory-muted/70 flex-1">
                  {study.tagPlaceholder}
                </p>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
