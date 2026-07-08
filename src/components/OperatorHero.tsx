import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';

export function OperatorHero() {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const contentY = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  return (
    <section
      ref={containerRef}
      id="operator-hero"
      className="relative w-full h-screen min-h-[600px] flex items-end overflow-hidden"
    >
      {/* 16:9 Video Container — fills the hero viewport */}
      <div className="absolute inset-0">
        <div className="video-container-16x9 !rounded-none" style={{ aspectRatio: 'unset', height: '100%' }}>
          <div className="video-placeholder">
            <span className="max-w-lg">
              [INSERT 60-SECOND HERO REEL: High-velocity montage prioritizing on-set leadership, complex logistical coordination, and technical execution scale.]
            </span>
          </div>
        </div>
      </div>

      {/* Dual-layer legibility scrim */}
      <div className="absolute inset-0 hero-scrim pointer-events-none" />

      {/* Content overlay */}
      <motion.div
        className="relative z-10 w-full max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 pb-16 sm:pb-20 lg:pb-24"
        style={{ y: contentY, opacity: contentOpacity }}
      >
        {/* Accent line */}
        <motion.div
          className="w-12 h-[2px] bg-gold mb-8"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ delay: 0.3, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          style={{ transformOrigin: 'left' }}
        />

        {/* Header */}
        <motion.h1
          className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-semibold tracking-tight text-ivory leading-[1.1] mb-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          style={{ textShadow: '0 2px 20px rgba(10, 15, 28, 0.8)' }}
        >
          Robert Phillip Lazau
          <span className="block text-lg sm:text-xl lg:text-2xl font-normal text-gold mt-2 tracking-normal">
            Director, Producer, Consulting Architect
          </span>
        </motion.h1>

        {/* Sub-header */}
        <motion.p
          className="max-w-2xl text-sm sm:text-base text-ivory-muted leading-relaxed mt-6"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          style={{ textShadow: '0 1px 12px rgba(10, 15, 28, 0.6)' }}
        >
          Golden Boy Productions LLC. Engineering foundations for complex multimedia ecosystems, episodic content, and scalable media management.
        </motion.p>

        {/* Scroll indicator */}
        <motion.div
          className="flex items-center gap-3 mt-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 1 }}
        >
          <span className="font-mono text-[10px] tracking-[0.2em] text-gold/70 uppercase">
            Explore
          </span>
          <div className="w-8 h-[1px] bg-gradient-to-r from-gold/70 to-transparent" />
        </motion.div>
      </motion.div>
    </section>
  );
}
