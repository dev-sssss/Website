import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Suspense, lazy } from "react";
import {
  ArrowRight,
  ShieldCheck, Zap, Users, Sparkles
} from "lucide-react";

const Spline = lazy(() => import("@splinetool/react-spline"));
import { Reveal } from "@/components/Reveal";
import { TiltCard } from "@/components/TiltCard";
import { ServicesScrollStack } from "@/components/ServicesScrollStack";
import { Counter } from "@/components/Counter";
import { Marquee } from "@/components/Marquee";
import { ProcessTimeline } from "@/components/ProcessTimeline";
import { ShuffleText } from "@/components/ShuffleText";
import TextPressure from "@/components/TextPressure";
import Shuffle from "@/components/Shuffle";
import { SpaceButton } from "@/components/SpaceButton";
import { MatrixBackground } from "@/components/MatrixBackground";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Sensetronix Software Services — Custom Software, Web, Mobile, Cloud & AI" },
      { name: "description", content: "Sensetronix Software Services is an IT company building web, mobile, game, cloud, AI and DevOps solutions, with internship & training programs." },
      { property: "og:title", content: "Sensetronix — Engineering Tomorrow's Software, Today" },
      { property: "og:description", content: "Custom software development company. Web, mobile, game, cloud, AI, DevOps and training services." },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          name: "Sensetronix Software Services",
          url: "https://www.sssss.co.in",
          email: "contact@sssss.co.in",
          telephone: "+91-9930960089",
          founder: "J. Martin Solomon",
          description: "IT software services company offering web, mobile, game, cloud, AI, DevOps and training.",
        }),
      },
    ],
  }),
  component: Home,
});



const features = [
  { icon: ShieldCheck, title: "Enterprise-grade", desc: "Security, compliance and reliability at every layer." },
  { icon: Zap, title: "Fast delivery", desc: "Agile sprints with continuous demos and transparent timelines." },
  { icon: Users, title: "Dedicated team", desc: "Senior engineers paired with your product team end to end." },
  { icon: Sparkles, title: "Crafted UX", desc: "Pixel-perfect interfaces that delight your users." },
];

const process = [
  { step: "01", title: "Discover", desc: "Workshops to define goals, scope and success metrics." },
  { step: "02", title: "Design", desc: "Architecture, UX flows and prototypes you can validate." },
  { step: "03", title: "Develop", desc: "Iterative sprints with weekly demos and feedback loops." },
  { step: "04", title: "Deploy", desc: "Cloud-native release with CI/CD, monitoring and security." },
  { step: "05", title: "Support", desc: "Maintenance, scaling, optimization and continuous evolution." },
];

const techStack = ["React", "Next.js", "Node.js", "TypeScript", "AWS", "Docker", "Kubernetes", "Python", "TensorFlow", "Unity", "Flutter", "PostgreSQL"];

function Home() {
  return (
    <>
      {/* HERO */}
      <section className="relative min-h-[92vh] flex items-center overflow-hidden">
        <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: 0 }}>
          <Suspense fallback={<div className="w-full h-full" />}>
            <Spline
              scene="https://prod.spline.design/9dD6rMW5ITh4BWE9/scene.splinecode"
              style={{ width: '100%', height: '100%' }}
            />
          </Suspense>
        </div>

        {/* Floating element taking up 1/4 (25%) of the right side — hidden on mobile */}
        <div className="hidden lg:block" style={{ position: 'absolute', top: '50%', right: '2%', width: '25%', height: '70%', transform: 'translateY(-50%)', zIndex: 5, pointerEvents: 'none' }}>
          <Suspense fallback={null}>
            <Spline
              className="mix-blend-screen"
              scene="https://prod.spline.design/5YLVEtbsNO10pwhh/scene.splinecode"
              style={{ width: '100%', height: '100%', backgroundColor: 'transparent' }}
            />
          </Suspense>
        </div>

        <div className="container-x relative py-12 sm:py-16 z-10 w-full max-w-7xl mr-auto text-left lg:pl-16 pointer-events-none">
          <div className="flex flex-col items-start">

            <div className="space-y-4 md:space-y-6 text-left w-full">
                
                <div className="flex flex-col gap-0 md:gap-2 w-full z-20 pt-12 md:pt-4">
                  {/* Load Pricedown (San Andreas theme) font */}
                  <link href="https://fonts.cdnfonts.com/css/pricedown" rel="stylesheet" />
                  <h1 className="font-display text-4xl sm:text-6xl md:text-[5rem] lg:text-[6.5rem] xl:text-[8rem] font-black tracking-tight text-gradient-brand leading-none drop-shadow-2xl uppercase relative inline-block">
                    <span className="animate-pulse" style={{ fontFamily: "'Pricedown', 'Impact', sans-serif", fontSize: "1.4em", verticalAlign: "baseline", color: "#00d4ff", textShadow: "0 0 20px rgba(0,212,255,0.5), 0 0 40px rgba(0,212,255,0.3)" }}>S</span>ensetronix
                  </h1>
                  <h2 className="font-display text-3xl sm:text-5xl md:text-[4rem] lg:text-[5.5rem] xl:text-[7rem] font-black tracking-tight text-white leading-none drop-shadow-xl uppercase">
                    <span className="animate-pulse" style={{ fontFamily: "'Pricedown', 'Impact', sans-serif", fontSize: "1.4em", verticalAlign: "baseline", color: "#00d4ff", textShadow: "0 0 20px rgba(0,212,255,0.5), 0 0 40px rgba(0,212,255,0.3)" }}>S</span>oftware
                  </h2>
                  <h2 className="font-display text-3xl sm:text-5xl md:text-[4rem] lg:text-[5.5rem] xl:text-[7rem] font-black tracking-tight text-white leading-none drop-shadow-xl uppercase">
                    <span className="animate-pulse" style={{ fontFamily: "'Pricedown', 'Impact', sans-serif", fontSize: "1.4em", verticalAlign: "baseline", color: "#00d4ff", textShadow: "0 0 20px rgba(0,212,255,0.5), 0 0 40px rgba(0,212,255,0.3)" }}>S</span>ervices
                  </h2>
                </div>

              </div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
                className="max-w-4xl mr-auto text-sm md:text-base text-muted-foreground/90 font-light mt-8 lg:mt-12 text-left leading-relaxed uppercase tracking-[0.1em] md:tracking-wider overflow-hidden"
              >
                <Shuffle
                  text="custom website development | mobile App development | game development | cloud Infrastructure | Al Integrations | DevOps | Internship & training"
                  shuffleDirection="right"
                  duration={0.35}
                  animationMode="evenodd"
                  shuffleTimes={1}
                  ease="power3.out"
                  stagger={0.03}
                  threshold={0.1}
                  triggerOnce={true}
                  triggerOnHover={true}
                  respectReducedMotion={true}
                  loop={false}
                  loopDelay={0}
                />
              </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
              className="mt-8 flex flex-wrap gap-3 justify-start pointer-events-auto"
            >
              <SpaceButton to="/services" className="group">
                Explore Services <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition" />
              </SpaceButton>
              <SpaceButton to="/contact" className="group">
                Start a Project
              </SpaceButton>
            </motion.div>
          </div>
        </div>
      </section>

      {/* MARQUEE */}
      <section className="border-y border-border/60 bg-card/30">
        <Marquee items={techStack} />
      </section>

      {/* STATS */}
      <section className="py-20">
        <div className="container-x grid grid-cols-2 md:grid-cols-4 gap-8">
          <Reveal><Counter to={50} label="Projects Delivered" /></Reveal>
          <Reveal delay={0.1}><Counter to={30} label="Happy Clients" /></Reveal>
          <Reveal delay={0.2}><Counter to={100} label="Interns Trained" /></Reveal>
          <Reveal delay={0.3}><Counter to={7} suffix="" label="Core Services" /></Reveal>
        </div>
      </section>

      {/* SERVICES */}
      <ServicesScrollStack />

      {/* WHY US */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-30" />
        <div className="container-x relative">
          <Reveal>
            <div className="text-center max-w-2xl mx-auto">
              <span className="text-xs uppercase tracking-[0.3em] text-[var(--brand-gold)]">Why Sensetronix</span>
              <h2 className="mt-3 font-heading text-3xl md:text-5xl font-bold">Built to deliver, designed to delight</h2>
            </div>
          </Reveal>
          <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((f, i) => (
              <Reveal key={f.title} delay={i * 0.08}>
                <div className="h-full rounded-2xl border border-border bg-card/60 p-6 hover:-translate-y-1 transition">
                  <f.icon className="h-7 w-7 text-[var(--brand-gold)]" />
                  <h3 className="mt-4 font-heading font-semibold">{f.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{f.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="relative w-full">
        <ProcessTimeline steps={process} />
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="container-x">
          <Reveal>
            <div className="relative overflow-hidden rounded-3xl border border-border bg-black p-10 md:p-16 grid lg:grid-cols-2 gap-10 items-center">
              <MatrixBackground />
              <div className="relative z-10 flex flex-col items-center text-center lg:items-start lg:text-left">
                <h2 className="font-heading text-3xl md:text-5xl font-bold">Let's build something great.</h2>
                <p className="mt-4 text-muted-foreground max-w-xl">
                  Tell us about your idea — we'll respond within one business day with a clear plan.
                </p>
                <div className="mt-8">
                  <SpaceButton to="/contact" className="group">
                    Start a Conversation <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition" />
                  </SpaceButton>
                </div>
              </div>
              <div className="relative h-[300px] w-full z-10 lg:h-[400px] spline-container">
                <Suspense
                  fallback={
                    <div className="flex h-full w-full items-center justify-center">
                      <div className="h-12 w-12 rounded-full border-2 border-[var(--brand-blue)] border-t-transparent animate-spin" />
                    </div>
                  }
                >
                  <Spline
                    scene="https://prod.spline.design/ebBHfHwCn3hNpOxY/scene.splinecode"
                    className="mix-blend-screen"
                    style={{ backgroundColor: 'transparent', pointerEvents: 'none' }}
                  />
                </Suspense>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
