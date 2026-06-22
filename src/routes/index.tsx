import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import {
  ArrowRight, ArrowUpRight, Code2, Smartphone, Gamepad2, Cloud, Brain, Cog, GraduationCap,
  ShieldCheck, Zap, Users, Sparkles
} from "lucide-react";
import { Suspense, lazy } from "react";
import { Reveal } from "@/components/Reveal";
import { TiltCard } from "@/components/TiltCard";
import { Counter } from "@/components/Counter";
import { Marquee } from "@/components/Marquee";
import { SplitText } from "@/components/SplitText";
import { MagneticButton } from "@/components/MagneticButton";
import { PinnedServices } from "@/components/PinnedServices";

const BlobHero = lazy(() => import("@/components/BlobHero").then(m => ({ default: m.BlobHero })));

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

const pinned = [
  { num: "01", title: "Web Development", desc: "Modern, blazing-fast web apps with React, Next.js and full-stack architecture.", tag: "Frontend · Backend" },
  { num: "02", title: "Mobile Apps", desc: "Native Android, iOS and cross-platform mobile experiences built for scale.", tag: "iOS · Android · Flutter" },
  { num: "03", title: "Game Studios", desc: "Immersive 2D & 3D games crafted with Unity and Unreal for every platform.", tag: "Unity · Unreal" },
  { num: "04", title: "Cloud & AWS", desc: "Cloud architecture, AWS hosting, migration, server management and scale.", tag: "AWS · GCP · Azure" },
  { num: "05", title: "AI Integrations", desc: "LLMs, vision, automation and data pipelines — bring AI into your product.", tag: "LLM · Vision · MLOps" },
  { num: "06", title: "DevOps", desc: "CI/CD pipelines, infrastructure-as-code, observability and reliability.", tag: "CI/CD · IaC · SRE" },
  { num: "07", title: "Training & Internships", desc: "Mentor-led programs preparing the next generation of software engineers.", tag: "Bootcamp · Mentorship" },
];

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
const services = [Code2, Smartphone, Gamepad2, Cloud, Brain, Cog, GraduationCap];

function Home() {
  return (
    <>
      {/* HERO — full-bleed 3D blob */}
      <section className="relative h-[100svh] min-h-[700px] w-full overflow-hidden">
        <Suspense fallback={<div className="absolute inset-0 bg-gradient-to-br from-[var(--brand-blue)]/30 via-background to-[var(--brand-gold)]/20" />}>
          <BlobHero />
        </Suspense>
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-background/60 via-transparent to-background" />

        <div className="container-x relative z-10 flex h-full flex-col justify-end pb-16 md:pb-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="flex items-center gap-3 text-xs uppercase tracking-[0.35em] text-muted-foreground"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--brand-gold)] animate-pulse" />
            Software Development Studio · Est. India
          </motion.div>

          <SplitText
            text="Engineering tomorrow's software, today."
            as="h1"
            className="mt-6 font-display text-[clamp(2.5rem,8vw,7.5rem)] font-extrabold leading-[0.95] max-w-[16ch] tracking-tighter"
          />

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9, duration: 0.8 }}
            className="mt-10 flex flex-col md:flex-row md:items-end md:justify-between gap-8"
          >
            <p className="text-base md:text-lg text-muted-foreground max-w-md">
              Sensetronix builds custom web, mobile, game, cloud and AI products — paired with DevOps and an industry-ready training program.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <MagneticButton>
                <Link to="/contact" className="group inline-flex items-center gap-3 rounded-full bg-foreground text-background pl-6 pr-2 py-2 font-medium">
                  Start a project
                  <span className="grid h-10 w-10 place-items-center rounded-full bg-[var(--brand-gold)] text-black transition-transform group-hover:rotate-45">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </Link>
              </MagneticButton>
              <MagneticButton strength={0.25}>
                <Link to="/services" className="inline-flex items-center gap-2 rounded-full border border-border bg-background/40 backdrop-blur px-6 py-3 text-sm font-medium hover:bg-background/70">
                  Explore services <ArrowRight className="h-4 w-4" />
                </Link>
              </MagneticButton>
            </div>
          </motion.div>
        </div>

        {/* scroll cue */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-[10px] uppercase tracking-[0.35em] text-muted-foreground">
          <span>Scroll</span>
          <span className="h-8 w-px bg-gradient-to-b from-foreground/60 to-transparent animate-pulse" />
        </div>
      </section>

      {/* MARQUEE */}
      <section className="border-y border-border/60 bg-card/30">
        <Marquee items={techStack} />
      </section>

      {/* MANIFESTO */}
      <section className="py-32 md:py-44">
        <div className="container-x grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-3">
            <span className="text-xs uppercase tracking-[0.3em] text-[var(--brand-gold)]">(About)</span>
          </div>
          <div className="lg:col-span-9">
            <SplitText
              text="We are a small, senior team designing and shipping software that companies depend on — from first concept to production at scale."
              as="p"
              className="font-display text-3xl md:text-5xl lg:text-6xl font-semibold leading-[1.05] tracking-tight"
              stagger={0.03}
            />
            <Reveal delay={0.2}>
              <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
                <Counter to={50} label="Projects delivered" />
                <Counter to={30} label="Happy clients" />
                <Counter to={100} label="Interns trained" />
                <Counter to={7} suffix="" label="Core services" />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* PINNED HORIZONTAL SERVICES */}
      <PinnedServices items={pinned} />

      {/* WHY US */}
      <section className="py-28 relative overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-25" />
        <div className="container-x relative">
          <Reveal>
            <div className="max-w-3xl">
              <span className="text-xs uppercase tracking-[0.3em] text-[var(--brand-gold)]">Why Sensetronix</span>
              <h2 className="mt-3 font-display text-4xl md:text-6xl font-bold tracking-tight">
                Built to deliver. <span className="text-gradient-brand">Designed to delight.</span>
              </h2>
            </div>
          </Reveal>
          <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((f, i) => (
              <Reveal key={f.title} delay={i * 0.08}>
                <TiltCard className="h-full rounded-2xl border border-border bg-card/60 p-7 hover:-translate-y-1 transition">
                  <f.icon className="h-7 w-7 text-[var(--brand-gold)]" />
                  <h3 className="mt-5 font-display text-xl font-semibold">{f.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{f.desc}</p>
                </TiltCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="py-28">
        <div className="container-x">
          <Reveal>
            <div className="max-w-3xl">
              <span className="text-xs uppercase tracking-[0.3em] text-[var(--brand-gold)]">Process</span>
              <h2 className="mt-3 font-display text-4xl md:text-6xl font-bold tracking-tight">From idea to impact.</h2>
            </div>
          </Reveal>
          <div className="mt-14 grid gap-px bg-border rounded-2xl overflow-hidden border border-border">
            {process.map((p, i) => (
              <Reveal key={p.step} delay={i * 0.05}>
                <div className="grid md:grid-cols-12 gap-6 bg-background p-8 md:p-10 group hover:bg-card transition">
                  <div className="md:col-span-2 font-display text-3xl md:text-4xl text-gradient-brand">{p.step}</div>
                  <h3 className="md:col-span-3 font-display text-2xl md:text-3xl font-semibold group-hover:translate-x-1 transition">{p.title}</h3>
                  <p className="md:col-span-6 text-muted-foreground self-center">{p.desc}</p>
                  <div className="md:col-span-1 flex justify-end items-center">
                    <ArrowRight className="h-5 w-5 text-muted-foreground group-hover:text-[var(--brand-gold)] group-hover:translate-x-1 transition" />
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
          <div className="mt-10 grid sm:grid-cols-7 gap-2 opacity-70">
            {services.map((Icon, i) => (
              <div key={i} className="flex justify-center py-4 border border-border rounded-xl">
                <Icon className="h-5 w-5" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-28">
        <div className="container-x">
          <Reveal>
            <div className="relative overflow-hidden rounded-[2rem] border border-border bg-gradient-to-br from-[var(--brand-blue)]/20 via-card to-[var(--brand-gold)]/20 p-12 md:p-20">
              <div className="absolute inset-0 bg-grid opacity-25" />
              <div className="relative max-w-3xl">
                <SplitText
                  text="Let's build something great together."
                  as="h2"
                  className="font-display text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight"
                />
                <p className="mt-6 text-muted-foreground max-w-xl">
                  Tell us about your idea — we'll respond within one business day with a clear plan and proposal.
                </p>
                <MagneticButton>
                  <Link to="/contact" className="mt-10 group inline-flex items-center gap-3 rounded-full bg-foreground text-background pl-6 pr-2 py-2 font-medium">
                    Start a conversation
                    <span className="grid h-10 w-10 place-items-center rounded-full bg-[var(--brand-gold)] text-black transition-transform group-hover:rotate-45">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </Link>
                </MagneticButton>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
