import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import {
  ArrowRight, Code2, Smartphone, Gamepad2, Cloud, Brain, Cog, GraduationCap,
  ShieldCheck, Zap, Users, Sparkles
} from "lucide-react";
import { HeroLogo } from "@/components/HeroLogo";
import { Reveal } from "@/components/Reveal";
import { TiltCard } from "@/components/TiltCard";
import { Counter } from "@/components/Counter";
import { Marquee } from "@/components/Marquee";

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

const services = [
  { icon: Code2, title: "Web Development", desc: "Modern, blazing-fast web apps with React, Next.js & full-stack architecture." },
  { icon: Smartphone, title: "App Development", desc: "Native Android, iOS and cross-platform mobile experiences." },
  { icon: Gamepad2, title: "Game Development", desc: "Immersive 2D & 3D games crafted with Unity and Unreal." },
  { icon: Cloud, title: "Cloud Solutions", desc: "AWS hosting, cloud migration, server management & scalable infra." },
  { icon: Brain, title: "AI Integrations", desc: "Bring AI to your product: LLMs, vision, automation & data pipelines." },
  { icon: Cog, title: "DevOps Services", desc: "CI/CD pipelines, IaC, observability & reliable deployments." },
  { icon: GraduationCap, title: "Training & Interns", desc: "Mentor-led internship & training programs for next-gen engineers." },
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
            <motion.span
              initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-border bg-card/60 backdrop-blur text-xs uppercase tracking-[0.25em] text-muted-foreground"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--brand-gold)] animate-pulse" />
              Software Development Company
            </motion.span>
            <motion.h1
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1, duration: 0.7 }}
              className="mt-5 font-heading text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.05]"
            >
              Engineering{" "}
              <span className="text-gradient-brand">tomorrow's software</span>, today.
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25, duration: 0.7 }}
              className="mt-6 text-base md:text-lg text-muted-foreground max-w-xl"
            >
              Sensetronix Software Services builds custom web, mobile, game, cloud and AI products — paired with DevOps and an industry-ready training program.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
              className="mt-8 flex flex-wrap gap-3"
            >
              <Link to="/services" className="group inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-gradient-to-r from-[var(--brand-blue)] to-[var(--brand-gold)] text-white font-semibold hover:opacity-90 transition glow-blue">
                Explore Services <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition" />
              </Link>
              <Link to="/contact" className="inline-flex items-center px-6 py-3 rounded-lg border border-border bg-card/50 backdrop-blur font-semibold hover:bg-muted transition">
                Start a Project
              </Link>
            </motion.div>
          </div>

          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1, delay: 0.2 }}>
            <HeroLogo />
            <div className="text-center mt-6">
              <p className="font-display text-2xl md:text-3xl tracking-[0.25em] text-gradient-brand">SENSETRONIX</p>
              <p className="mt-1 text-xs uppercase tracking-[0.35em] text-muted-foreground">Software Services</p>
            </div>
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
      <section className="py-20 relative">
        <div className="container-x">
          <Reveal>
            <div className="text-center max-w-2xl mx-auto">
              <span className="text-xs uppercase tracking-[0.3em] text-[var(--brand-gold)]">What we do</span>
              <h2 className="mt-3 font-heading text-3xl md:text-5xl font-bold">Services that ship outcomes</h2>
              <p className="mt-4 text-muted-foreground">From idea to launch — end-to-end software services for ambitious teams.</p>
            </div>
          </Reveal>
          <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((s, i) => (
              <Reveal key={s.title} delay={i * 0.05}>
                <TiltCard className="group h-full rounded-2xl border border-border bg-card/60 backdrop-blur p-7 hover:border-[var(--brand-blue)]/60 transition-all hover:shadow-xl">
                  <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-[var(--brand-blue)]/20 to-[var(--brand-gold)]/20 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                    <s.icon className="h-6 w-6 text-[var(--brand-blue)]" />
                  </div>
                  <h3 className="font-heading text-xl font-semibold">{s.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{s.desc}</p>
                </TiltCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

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
      <section className="py-20">
        <div className="container-x">
          <Reveal>
            <div className="text-center max-w-2xl mx-auto">
              <span className="text-xs uppercase tracking-[0.3em] text-[var(--brand-gold)]">Our process</span>
              <h2 className="mt-3 font-heading text-3xl md:text-5xl font-bold">From idea to impact</h2>
            </div>
          </Reveal>
          <div className="mt-14 relative">
            <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-[var(--brand-blue)] via-[var(--brand-gold)] to-transparent hidden md:block" />
            <div className="space-y-10">
              {process.map((p, i) => (
                <Reveal key={p.step} delay={i * 0.06}>
                  <div className={`md:grid md:grid-cols-2 gap-8 items-center ${i % 2 ? "md:[direction:rtl]" : ""}`}>
                    <div className="md:[direction:ltr]">
                      <div className="rounded-2xl border border-border bg-card/60 p-6">
                        <div className="font-display text-3xl text-gradient-brand">{p.step}</div>
                        <h3 className="mt-2 font-heading text-2xl font-semibold">{p.title}</h3>
                        <p className="mt-2 text-muted-foreground">{p.desc}</p>
                      </div>
                    </div>
                    <div className="hidden md:flex justify-center">
                      <div className="h-4 w-4 rounded-full bg-gradient-to-br from-[var(--brand-blue)] to-[var(--brand-gold)] ring-8 ring-background" />
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="container-x">
          <Reveal>
            <div className="relative overflow-hidden rounded-3xl border border-border bg-gradient-to-br from-[var(--brand-blue)]/15 via-card to-[var(--brand-gold)]/15 p-10 md:p-16 text-center">
              <div className="absolute inset-0 bg-grid opacity-30" />
              <div className="relative">
                <h2 className="font-heading text-3xl md:text-5xl font-bold">Let's build something great.</h2>
                <p className="mt-4 text-muted-foreground max-w-xl mx-auto">
                  Tell us about your idea — we'll respond within one business day with a clear plan.
                </p>
                <Link to="/contact" className="mt-8 inline-flex items-center gap-2 px-7 py-3.5 rounded-lg bg-gradient-to-r from-[var(--brand-blue)] to-[var(--brand-gold)] text-white font-semibold glow-blue">
                  Start a Conversation <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
