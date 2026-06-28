import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';

export function KineticScrollHeader() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);

  return (
    <div ref={containerRef} className="relative h-[120vh] w-full flex items-center justify-center overflow-hidden">
      {/* Background Cucuteni Watermark */}
      <motion.div 
        className="absolute inset-0 z-0 flex items-center justify-center opacity-5"
        style={{ y: y2 }}
      >
        <svg viewBox="0 0 500 500" className="w-[150vw] h-auto max-w-none text-gold stroke-current fill-none stroke-[0.5px]">
          <path d="M 250,50 C 350,150 450,200 400,350 C 350,500 150,500 100,350 C 50,200 150,150 250,50 Z" />
          <path d="M 250,100 C 300,150 350,200 350,300 C 350,400 150,400 150,300 C 150,200 200,150 250,100 Z" />
          <path d="M 250,150 C 270,180 300,220 280,270 C 260,320 180,300 200,250 C 220,200 230,170 250,150 Z" />
        </svg>
      </motion.div>

      <motion.div 
        className="relative z-10 flex flex-col items-center text-center w-full px-6 mix-blend-difference"
        style={{ y: y1, opacity, scale }}
      >
        <h1 className="text-[12vw] leading-[0.8] tracking-tighter font-serif text-bone uppercase whitespace-nowrap">
          Golden Boy
        </h1>
        <div className="flex items-center justify-between w-full max-w-[50vw] mt-[4vw]">
          <span className="font-mono text-[10px] tracking-[0.3em] text-gold uppercase">Est. 2026</span>
          <span className="font-mono text-[10px] tracking-[0.3em] text-gold uppercase">Robert Phillip Lazau</span>
          <span className="font-mono text-[10px] tracking-[0.3em] text-gold uppercase">Portland Oregon</span>
        </div>
        <h1 className="text-[14vw] leading-[0.8] tracking-tighter font-serif text-bone uppercase whitespace-nowrap mt-[2vw]">
          Productions
        </h1>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div 
        className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4"
        style={{ opacity }}
      >
        <span className="font-mono text-[9px] tracking-[0.5em] text-gold uppercase">Descend</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-gold to-transparent" />
      </motion.div>
    </div>
  );
}
