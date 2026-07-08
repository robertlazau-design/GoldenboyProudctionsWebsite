export function OperatorFooter() {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="operator-footer" className="relative w-full bg-navy border-t border-slate-light/20">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 py-12 sm:py-16">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-8">
          {/* Brand block */}
          <div className="flex flex-col gap-2">
            <span className="text-base font-semibold text-ivory tracking-tight">
              Robert Phillip Lazau
            </span>
            <span className="font-mono text-[10px] tracking-[0.2em] text-gold/70 uppercase">
              Director &middot; Producer &middot; Consulting Architect
            </span>
          </div>

          {/* Contact & location */}
          <div className="flex flex-col sm:items-end gap-2">
            <a
              href="mailto:contact@goldenboyproductions.com"
              className="font-mono text-xs text-ivory-muted hover:text-gold transition-colors duration-300"
            >
              contact@goldenboyproductions.com
            </a>
            <span className="font-mono text-[10px] tracking-[0.15em] text-ivory-muted/50 uppercase">
              Portland, Oregon
            </span>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 pt-6 border-t border-slate-light/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <span className="font-mono text-[10px] tracking-[0.1em] text-ivory-muted/40">
            &copy; {currentYear} Golden Boy Productions LLC. All rights reserved.
          </span>
          <span className="font-mono text-[10px] tracking-[0.1em] text-ivory-muted/30">
            Engineered for performance.
          </span>
        </div>
      </div>
    </footer>
  );
}
