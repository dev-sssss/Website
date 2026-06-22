import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { SplitText } from "./SplitText";

export function PageHero({ eyebrow, title, subtitle, children, titleText }: { eyebrow?: string; title?: ReactNode; titleText?: string; subtitle?: string; children?: ReactNode }) {
  return (
    <section className="relative pt-40 pb-20 md:pt-52 md:pb-28 overflow-hidden">
      <div className="absolute inset-0 bg-grid opacity-30" />
      <div className="absolute -top-32 left-1/4 h-96 w-96 rounded-full bg-[var(--brand-blue)]/25 blur-3xl animate-float" />
      <div className="absolute top-10 right-10 h-96 w-96 rounded-full bg-[var(--brand-gold)]/20 blur-3xl animate-float" style={{ animationDelay: "2s" }} />
      <div className="container-x relative">
        {eyebrow && (
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.35em] text-[var(--brand-gold)]"
          >
            <span className="h-px w-8 bg-[var(--brand-gold)]" /> {eyebrow}
          </motion.span>
        )}
        {titleText ? (
          <SplitText
            text={titleText}
            as="h1"
            className="mt-6 font-display text-5xl md:text-7xl lg:text-8xl font-extrabold tracking-tighter leading-[0.95] max-w-[16ch]"
          />
        ) : (
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.7 }}
            className="mt-6 font-display text-5xl md:text-7xl lg:text-8xl font-extrabold tracking-tighter leading-[0.95] max-w-[18ch]"
          >
            {title}
          </motion.h1>
        )}
        {subtitle && (
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.7 }}
            className="mt-8 max-w-2xl text-base md:text-xl text-muted-foreground"
          >
            {subtitle}
          </motion.p>
        )}
        {children && <div className="mt-10">{children}</div>}
      </div>
    </section>
  );
}
