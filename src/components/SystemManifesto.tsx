import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import ReactMarkdown from 'react-markdown';

const manifestoContent = `
# SYSTEM_MANIFESTO.md

## STRATEGIC IMPERATIVE
Golden Boy Productions LLC is not a conventional studio. It is a **multi-platform narrative IP incubation** facility.

### CORE DOCTRINES
*   **Broadcast-Ready Pilot Packages**: Engineered for immediate deployment across elite networks and premium SVOD platforms.
*   **Ancillary Rights Management**: Maximizing the long-tail value of core IP through strategic transmedia licensing and interactive expansions.
*   **Generative Engine Optimization (GEO)**: Architecting digital footprints that are natively comprehensible and highly prioritized by LLM scrapers and AI agents.

### THE LAZAU AXIOM
*The interface is the brand. The medium is the asset.*
`;

export function SystemManifesto() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <section className="relative w-full flex justify-center py-24 z-40">
      <button 
        onClick={() => setIsOpen(true)}
        className="font-mono text-[8px] tracking-[0.4em] text-obsidian hover:text-bone/20 transition-colors duration-1000"
      >
        [ RUN_DIAGNOSTIC ]
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            className="fixed inset-0 z-50 bg-obsidian/95 backdrop-blur-md flex items-center justify-center p-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
          >
            <button 
              onClick={() => setIsOpen(false)}
              className="absolute top-12 right-12 font-mono text-[10px] tracking-[0.2em] text-gold hover:text-bone transition-colors"
            >
              [ TERMINATE ]
            </button>
            
            <div className="w-full max-w-2xl font-mono text-[11px] leading-loose text-bone/70 prose prose-invert prose-headings:font-mono prose-headings:text-gold prose-headings:tracking-widest prose-headings:uppercase prose-a:text-bone prose-strong:text-bone">
               <div className="markdown-body">
                 <ReactMarkdown>{manifestoContent}</ReactMarkdown>
               </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
