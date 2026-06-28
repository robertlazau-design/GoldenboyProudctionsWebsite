import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';

export function FrontierVault() {
  const [unlocked, setUnlocked] = useState(false);
  const [passcode, setPasscode] = useState('');
  const [showForm, setShowForm] = useState(false);

  const handleUnlock = (e: React.FormEvent) => {
    e.preventDefault();
    if (passcode === 'LAZAU') {
      setUnlocked(true);
    } else {
      // Small shake animation could go here, or just clear it
      setPasscode('');
    }
  };

  return (
    <section className="relative w-full h-screen flex flex-col items-center justify-center bg-obsidian py-20">
      <AnimatePresence mode="wait">
        {!unlocked ? (
          <motion.div 
            key="locked"
            className="flex flex-col items-center w-full max-w-md"
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.8 }}
          >
            {/* Cucuteni Fluid Swirl -> 8 Pointed Star Animation */}
            <motion.div className="mb-16 relative w-24 h-24 flex items-center justify-center">
              <motion.svg 
                viewBox="0 0 100 100" 
                className="absolute inset-0 w-full h-full text-gold stroke-current fill-none stroke-[0.5px]"
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              >
                {/* Cucuteni swirl approximation */}
                <path d="M 50,10 C 80,10 90,40 50,50 C 10,60 20,90 50,90 C 80,90 90,60 50,50 Z" />
                <path d="M 20,20 C 50,0 80,20 80,50 C 80,80 50,100 20,80 C -10,50 20,0 20,20 Z" />
              </motion.svg>
            </motion.div>

            <form onSubmit={handleUnlock} className="w-full flex flex-col items-center group">
              <input 
                type="password" 
                value={passcode}
                onChange={(e) => setPasscode(e.target.value)}
                placeholder="ENTER CLEARANCE CODE"
                className="w-64 text-center bg-transparent border-none outline-none font-mono text-xs tracking-[0.3em] text-bone placeholder:text-bone/20 focus:ring-0 pb-2"
                style={{ WebkitAppearance: 'none' }}
              />
              <motion.div 
                className="w-8 h-[1px] bg-gold mt-1 group-focus-within:w-64 transition-all duration-700 ease-out"
              />
            </form>

            <div className="mt-12 flex flex-col items-center">
              {!showForm ? (
                <button 
                  onClick={() => setShowForm(true)}
                  className="font-mono text-[9px] tracking-[0.2em] text-gold/50 hover:text-gold transition-colors"
                >
                  [ REQUEST ACCESS ]
                </button>
              ) : (
                <motion.form 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="w-full max-w-sm flex flex-col gap-6 items-center"
                  onSubmit={(e) => {
                    e.preventDefault();
                    window.location.href = "mailto:robert.lazau@poseprostudios.com?subject=Access Request: Vault";
                  }}
                >
                  <input type="text" placeholder="IDENTITY / ORG" className="w-full text-center bg-transparent border-b-[0.5px] border-bone/20 outline-none font-mono text-[10px] tracking-[0.2em] text-bone placeholder:text-bone/30 focus:border-gold pb-2 transition-colors" />
                  <input type="email" placeholder="SECURE COMM LINK (EMAIL)" className="w-full text-center bg-transparent border-b-[0.5px] border-bone/20 outline-none font-mono text-[10px] tracking-[0.2em] text-bone placeholder:text-bone/30 focus:border-gold pb-2 transition-colors" />
                  <button type="submit" className="mt-4 font-mono text-[10px] tracking-[0.2em] text-gold hover:text-bone transition-colors">
                    TRANSMIT
                  </button>
                </motion.form>
              )}
            </div>
          </motion.div>
        ) : (
          <motion.div 
            key="unlocked"
            className="flex flex-col items-center w-full max-w-4xl px-8"
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* 8 Pointed Star */}
             <motion.div className="mb-16 relative w-32 h-32 flex items-center justify-center">
                <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full text-gold stroke-current fill-none stroke-[0.5px]">
                  <polygon points="50,5 60,40 95,50 60,60 50,95 40,60 5,50 40,40" />
                  <polygon points="50,20 58,42 80,50 58,58 50,80 42,58 20,50 42,42" />
                </svg>
             </motion.div>
             <h2 className="text-4xl font-serif text-bone tracking-widest uppercase mb-8">Vault Unsealed</h2>
             <div className="w-full text-center font-mono text-[11px] leading-loose text-bone/60 max-w-2xl">
               DATA STREAM ESTABLISHED. PROJECT ALPHA PILOT PACKAGE READY FOR REVIEW.
               TRANSMEDIA ANCILLARY RIGHTS UNLOCKED. PROPRIETARY INCUBATION METRICS AVAILABLE.
             </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
