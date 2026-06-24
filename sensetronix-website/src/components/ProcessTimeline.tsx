import { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";

interface Step {
  step: string;
  title: string;
  desc: string;
}

export function ProcessTimeline({ steps }: { steps: Step[] }) {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Outer container dictates duration of scrub (e.g. 400vh)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, { stiffness: 400, damping: 90 });

  return (
    <div ref={containerRef} className="relative h-[400vh] w-full">
      {/* Sticky container that locks during the scroll */}
      <div className="sticky top-0 h-screen w-full flex flex-col items-center overflow-hidden py-6 md:py-[4vh] bg-background">
        
        {/* Title pinned */}
        <div className="text-center max-w-2xl mx-auto px-4 shrink-0 z-20">
          <span className="text-xs uppercase tracking-[0.3em] text-[var(--brand-gold)]">Our process</span>
          <h2 className="mt-3 font-heading text-3xl md:text-5xl font-bold">From idea to impact</h2>
        </div>

        {/* Timeline wrapper */}
        <div className="relative w-full max-w-5xl flex-1 mx-auto px-4 md:px-8 mt-6 md:mt-[3vh] pb-4 h-full">
          
          {/* Background Track */}
          <div className="absolute left-[38px] md:left-1/2 top-0 bottom-0 w-1 md:-translate-x-1/2 bg-border/50 rounded-full" />
          
          {/* Glowing Line */}
          <motion.div 
            className="absolute left-[38px] md:left-1/2 top-0 bottom-0 w-1 md:-translate-x-1/2 bg-gradient-to-b from-[var(--brand-blue)] to-[var(--brand-gold)] rounded-full origin-top shadow-[0_0_20px_rgba(80,150,255,0.8)] z-10"
            style={{ scaleY: smoothProgress }}
          />

          <div className="relative z-20 w-full flex flex-col justify-between h-full">
            {steps.map((p, i) => (
              <TimelineItem key={p.step} p={p} i={i} progress={smoothProgress} total={steps.length} />
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}

function TimelineItem({ p, i, progress, total }: { p: Step; i: number; progress: any; total: number }) {
  const target = i / Math.max(total - 1, 1);
  
  const isLit = useTransform(progress, [Math.max(0, target - 0.15), target], [0.3, 1]);
  const glow = useTransform(progress, [Math.max(0, target - 0.15), target], [0, 1]);
  const scale = useTransform(progress, [Math.max(0, target - 0.15), target], [0.8, 1.1]);

  return (
    <div className={`relative flex items-center justify-between w-full h-auto py-1 md:py-1 ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
      
      {/* Node */}
      <motion.div 
        className="absolute left-[28px] md:left-1/2 md:-translate-x-1/2 top-1/2 -translate-y-1/2 h-5 w-5 md:h-6 md:w-6 rounded-full border-2 border-background bg-card flex items-center justify-center z-30 shadow-lg"
        style={{ scale, opacity: isLit }}
      >
        <motion.div 
          className="h-full w-full rounded-full bg-gradient-to-br from-[var(--brand-blue)] to-[var(--brand-gold)]"
          style={{ opacity: glow }}
        />
        <motion.div 
          className="absolute inset-0 rounded-full bg-[var(--brand-gold)]/50 blur-[10px] -z-10"
          style={{ opacity: glow }}
        />
      </motion.div>

      {/* Content for Desktop */}
      <motion.div 
        className={`hidden md:flex flex-col justify-center w-[42%] ${i % 2 === 0 ? 'items-end text-right' : 'items-start text-left'}`}
        style={{ opacity: isLit, scale: useTransform(progress, [Math.max(0, target - 0.15), target], [0.95, 1]) }}
      >
        <div className={`px-5 py-3 rounded-2xl border border-border/40 bg-card/60 backdrop-blur-md shadow-lg transition-all duration-300 relative overflow-hidden flex flex-col w-full ${i % 2 === 0 ? 'items-end text-right' : 'items-start text-left'}`}>
          <motion.div 
            className="absolute inset-0 bg-gradient-to-br from-[var(--brand-blue)]/5 to-[var(--brand-gold)]/5 pointer-events-none"
            style={{ opacity: glow }}
          />
          <div className={`flex items-center gap-3 mb-1 ${i % 2 === 0 ? 'flex-row-reverse' : 'flex-row'}`}>
            <div className="font-display text-2xl lg:text-3xl font-bold text-gradient-brand">{p.step}</div>
            <h3 className="font-heading text-xl lg:text-2xl font-bold">{p.title}</h3>
          </div>
          <p className="text-muted-foreground leading-relaxed text-sm lg:text-base">{p.desc}</p>
        </div>
      </motion.div>
      
      {/* Content for Mobile */}
      <motion.div 
        className={`flex md:hidden flex-col justify-center border border-border/40 ml-[70px] mr-2 flex-1 py-3 px-4 rounded-2xl bg-card/60 backdrop-blur-md relative overflow-hidden`}
        style={{ opacity: isLit, scale: useTransform(progress, [Math.max(0, target - 0.15), target], [0.95, 1]) }}
      >
        <motion.div 
          className="absolute inset-0 bg-gradient-to-br from-[var(--brand-blue)]/5 to-[var(--brand-gold)]/5 pointer-events-none"
          style={{ opacity: glow }}
        />
        <div className="flex items-center gap-3 mb-1">
          <div className="font-display text-lg font-bold text-gradient-brand">{p.step}</div>
          <h3 className="font-heading text-lg font-bold">{p.title}</h3>
        </div>
        <p className="text-xs text-muted-foreground leading-snug line-clamp-2">{p.desc}</p>
      </motion.div>

      {/* Spacer for desktop layout */}
      <div className="hidden md:block w-[42%]" />
    </div>
  );
}
