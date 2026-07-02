import { motion } from 'motion/react';

export function InstitutionalSlate() {
  return (
    <section className="relative w-full py-32 flex flex-col items-center">
      <div className="w-[1px] h-32 bg-gradient-to-b from-transparent to-bone/20 mb-24" />

      <div className="w-full max-w-6xl px-12 grid grid-cols-1 md:grid-cols-2 gap-32 relative">
        {/* Timeline Line */}
        <div className="absolute left-1/2 top-0 bottom-0 w-[1px] bg-bone/10 hidden md:block" />

        {/* Item 1 */}
        <div className="flex flex-col text-right items-end pr-12 md:pr-24 relative">
          <div className="absolute right-0 top-2 w-[5px] h-[5px] bg-gold rounded-full translate-x-1/2 md:translate-x-[calc(50%+3rem)] hidden md:block" />
          <span className="font-mono text-[10px] tracking-[0.3em] text-gold mb-6 uppercase">IP Architecture</span>
          <h3 className="text-4xl md:text-5xl font-serif text-bone tracking-tight leading-tight mb-8">Ironclad<br/>Portfolio</h3>
          <p className="font-mono text-[11px] leading-relaxed text-bone/60 max-w-[300px]">
            Every original property is legally insulated under a centralized corporate holding entity. We guarantee a pristine chain of title, zero creator encumbrances, and rigorously documented rights management. The portfolio is legally engineered from the ground up for frictionless studio acquisition.
          </p>
        </div>

        {/* Spacer for grid */}
        <div className="hidden md:block" />

        {/* Spacer for grid */}
        <div className="hidden md:block" />

        {/* Item 2 */}
        <div className="flex flex-col text-left items-start pl-12 md:pl-24 relative mt-16 md:mt-0">
          <div className="absolute left-0 top-2 w-[5px] h-[5px] bg-gold rounded-full -translate-x-1/2 md:-translate-x-[calc(50%+3rem)] hidden md:block" />
          <span className="font-mono text-[10px] tracking-[0.3em] text-gold mb-6 uppercase">Development</span>
          <h3 className="text-4xl md:text-5xl font-serif text-bone tracking-tight leading-tight mb-8">Turnkey IP<br/>Packaging</h3>
          <p className="font-mono text-[11px] leading-relaxed text-bone/60 max-w-[300px]">
            We deliver fully realized series bibles, advanced pre-visualization, and definitive multi-season narrative roadmaps. By compressing the conceptual timeline with highly structured creative blueprints, we eliminate guesswork and provide an executable, broadcast-ready game plan from day one.
          </p>
        </div>

        {/* Item 3 */}
        <div className="flex flex-col text-right items-end pr-12 md:pr-24 relative mt-16 md:mt-0">
          <div className="absolute right-0 top-2 w-[5px] h-[5px] bg-gold rounded-full translate-x-1/2 md:translate-x-[calc(50%+3rem)] hidden md:block" />
          <span className="font-mono text-[10px] tracking-[0.3em] text-gold mb-6 uppercase">Creative Advisory</span>
          <h3 className="text-4xl md:text-5xl font-serif text-bone tracking-tight leading-tight mb-8">Visionary Brand<br/>Consulting</h3>
          <p className="font-mono text-[11px] leading-relaxed text-bone/60 max-w-[300px]">
            We provide bespoke creative advisory designed to meticulously elevate your brand’s public likeness. Serving as your strategic partner, we guide the conceptual and aesthetic facelift of your business, ensuring it resonates flawlessly with your target demographic. Through exclusive one on one consulting, we help you bridge the gap between raw identity and market execution, architecting a highly magnetic and consumer friendly visual ecosystem that showcases your unique value to the world.
          </p>
        </div>

        {/* Spacer for grid */}
        <div className="hidden md:block" />
      </div>

      <div className="w-[1px] h-32 bg-gradient-to-b from-bone/20 to-transparent mt-24" />
    </section>
  );
}
