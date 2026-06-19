import { animate, useInView, useMotionValue, useTransform, motion } from "framer-motion";
import { useEffect, useRef } from "react";

export function Counter({ to, suffix = "+", label }: { to: number; suffix?: string; label: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true });
  const v = useMotionValue(0);
  const rounded = useTransform(v, (n) => Math.floor(n).toLocaleString());

  useEffect(() => {
    if (inView) animate(v, to, { duration: 1.8, ease: "easeOut" });
  }, [inView, to, v]);

  return (
    <div ref={ref} className="text-center">
      <div className="font-display text-4xl md:text-5xl text-gradient-brand flex items-baseline justify-center">
        <motion.span>{rounded}</motion.span>
        <span>{suffix}</span>
      </div>
      <p className="mt-2 text-sm text-muted-foreground uppercase tracking-widest">{label}</p>
    </div>
  );
}
