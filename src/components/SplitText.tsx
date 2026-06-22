import { motion, useInView } from "framer-motion";
import { useRef, type ElementType } from "react";

export function SplitText({
  text,
  className = "",
  as: Tag = "h2" as ElementType,
  delay = 0,
  stagger = 0.05,
}: {
  text: string;
  className?: string;
  as?: ElementType;
  delay?: number;
  stagger?: number;
}) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  const words = text.split(" ");

  const MotionTag = motion(Tag as any);

  return (
    <MotionTag ref={ref as any} className={className} aria-label={text}>
      {words.map((w, i) => (
        <span key={i} className="inline-block overflow-hidden align-bottom pr-[0.25em]">
          <motion.span
            className="inline-block will-change-transform"
            initial={{ y: "110%", opacity: 0 }}
            animate={inView ? { y: "0%", opacity: 1 } : {}}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1], delay: delay + i * stagger }}
          >
            {w}
          </motion.span>
        </span>
      ))}
    </MotionTag>
  );
}
