import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

type Item = { num: string; title: string; desc: string; tag: string };

export function PinnedServices({ items }: { items: Item[] }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const wrap = wrapRef.current;
    const track = trackRef.current;
    if (!wrap || !track) return;

    const mm = gsap.matchMedia();
    mm.add("(min-width: 900px)", () => {
      const distance = () => track.scrollWidth - window.innerWidth + 80;
      const tween = gsap.to(track, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: wrap,
          start: "top top",
          end: () => "+=" + distance(),
          pin: true,
          scrub: 0.6,
          invalidateOnRefresh: true,
          anticipatePin: 1,
        },
      });
      return () => {
        tween.scrollTrigger?.kill();
        tween.kill();
      };
    });

    return () => mm.revert();
  }, [items.length]);

  return (
    <section ref={wrapRef} className="relative overflow-hidden bg-background">
      <div className="container-x pt-24 pb-10">
        <span className="text-xs uppercase tracking-[0.3em] text-[var(--brand-gold)]">Capabilities</span>
        <h2 className="mt-3 font-display text-4xl md:text-6xl font-bold max-w-3xl">
          Seven disciplines.<br />
          <span className="text-gradient-brand">One engineering team.</span>
        </h2>
      </div>
      <div ref={trackRef} className="flex gap-6 pl-6 md:pl-16 pr-20 pb-24 will-change-transform">
        {items.map((it) => (
          <article
            key={it.title}
            className="group relative shrink-0 w-[78vw] sm:w-[55vw] md:w-[44vw] lg:w-[36vw] xl:w-[30vw] aspect-[4/5] rounded-3xl border border-border bg-card/70 backdrop-blur p-8 overflow-hidden hover:border-[var(--brand-blue)]/60 transition-colors"
          >
            <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[var(--brand-blue)]/20 blur-3xl group-hover:bg-[var(--brand-gold)]/25 transition-colors" />
            <div className="absolute inset-0 bg-grid opacity-20" />
            <div className="relative flex h-full flex-col justify-between">
              <div>
                <div className="font-display text-sm tracking-[0.3em] text-muted-foreground">{it.num}</div>
                <h3 className="mt-6 font-display text-3xl md:text-4xl font-bold leading-[1.05]">{it.title}</h3>
              </div>
              <div>
                <p className="text-sm md:text-base text-muted-foreground max-w-sm">{it.desc}</p>
                <div className="mt-6 inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-[var(--brand-gold)]">
                  <span className="h-px w-8 bg-[var(--brand-gold)]" /> {it.tag}
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
