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
        <div className="absolute inset-0 bg-grid opacity-50" />
        <div className="absolute -top-32 left-1/4 h-96 w-96 rounded-full bg-[var(--brand-blue)]/30 blur-3xl animate-float" />
        <div className="absolute -bottom-32 right-1/4 h-96 w-96 rounded-full bg-[var(--brand-gold)]/25 blur-3xl animate-float" style={{ animationDelay: "2s" }} />

        <div className="container-x relative grid lg:grid-cols-2 gap-12 items-center py-16">
          <div>

            <div className="mt-5 flex flex-col">
              <h1 className="flex flex-col">
                <ShuffleText
                  text="SENSETRONIX"
                  className="font-display text-4xl sm:text-5xl md:text-[3.5rem] lg:text-[4rem] xl:text-[4.5rem] font-bold tracking-tight text-gradient-brand leading-none mb-1 md:mb-2"
                />
                <ShuffleText
                  text="SOFTWARE SERVICES"
                  delay={0.6}
                  className="font-display text-base sm:text-lg md:text-xl lg:text-2xl font-bold tracking-[0.2em] md:tracking-[0.25em] text-foreground uppercase"
                />
              </h1>
            </div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.2, duration: 0.7 }}
              className="mt-6 md:mt-8 text-xl md:text-2xl text-foreground font-heading font-medium tracking-wide"
            >
              wending machine
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.4, duration: 0.7 }}
              className="mt-4 text-base md:text-lg text-muted-foreground max-w-xl"
            >
              Building custom web, mobile, game, cloud and AI products — paired with DevOps and an industry-ready training program.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
              className="mt-8 flex flex-wrap gap-3"
            >
              <SpaceButton to="/services" className="group">
                Explore Services <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition" />
              </SpaceButton>
              <SpaceButton to="/contact" className="group">
                Start a Project
              </SpaceButton>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="relative h-[400px] sm:h-[500px] lg:h-[550px] w-full overflow-hidden spline-container"
          >
            <Suspense
              fallback={
                <div className="flex h-full w-full items-center justify-center">
                  <div className="h-12 w-12 rounded-full border-2 border-[var(--brand-blue)] border-t-transparent animate-spin" />
                </div>
              }
            >
              <div
                style={{
                  position: 'absolute',
                  top: '50%',
                  left: '50%',
                  width: 1200,
                  height: 1200,
                  transform: 'translate(-50%, -50%) scale(0.5)',
                  transformOrigin: 'center center',
                  mixBlendMode: 'screen',
                }}
              >
                <Spline
                  scene="https://prod.spline.design/Vx9Ecn0Z90Wq-qPG/scene.splinecode"
                  style={{ width: '100%', height: '100%', backgroundColor: 'transparent', pointerEvents: 'none' }}
                />
              </div>
            </Suspense>
          </motion.div>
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
