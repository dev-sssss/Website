import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { Target, Eye, Heart, Award, Rocket, Lightbulb } from "lucide-react";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Sensetronix — IT Software Services Company" },
      { name: "description", content: "Learn about Sensetronix Software Services — our vision, mission, values, and how we engineer modern software solutions for clients worldwide." },
      { property: "og:title", content: "About Sensetronix Software Services" },
      { property: "og:description", content: "Our story, mission and the engineering principles behind Sensetronix." },
    ],
  }),
  component: About,
});

const values = [
  { icon: Award, title: "Excellence", desc: "We hold every line of code to a high engineering bar." },
  { icon: Heart, title: "Integrity", desc: "Honest timelines, transparent pricing, no shortcuts." },
  { icon: Rocket, title: "Velocity", desc: "Ship fast, learn faster — without sacrificing quality." },
  { icon: Lightbulb, title: "Innovation", desc: "We bring fresh ideas, modern stacks and bold thinking." },
];

function About() {
  return (
    <>
      <PageHero
        eyebrow="About Us"
        title={<>Crafted by engineers, <span className="text-gradient-brand">driven by impact</span>.</>}
        subtitle="Sensetronix Software Services is an IT software company helping startups and enterprises turn ideas into reliable, scalable digital products."
      />

      <section className="container-x py-16 grid md:grid-cols-2 gap-10">
        <Reveal>
          <div className="rounded-2xl border border-border bg-card/60 p-8 h-full">
            <Target className="h-8 w-8 text-[var(--brand-blue)]" />
            <h2 className="mt-4 font-heading text-2xl font-bold">Our Mission</h2>
            <p className="mt-3 text-muted-foreground">
              To make modern software accessible — building production-grade web, mobile, cloud and AI products for teams of every size, while training the next generation of engineers.
            </p>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="rounded-2xl border border-border bg-card/60 p-8 h-full">
            <Eye className="h-8 w-8 text-[var(--brand-gold)]" />
            <h2 className="mt-4 font-heading text-2xl font-bold">Our Vision</h2>
            <p className="mt-3 text-muted-foreground">
              To become a trusted technology partner recognized for engineering quality, customer delight and a culture that grows the talent powering tomorrow's software.
            </p>
          </div>
        </Reveal>
      </section>

      <section className="container-x py-16">
        <Reveal>
          <div className="rounded-3xl border border-border bg-gradient-to-br from-[var(--brand-blue)]/10 to-[var(--brand-gold)]/10 p-8 md:p-12">
            <span className="text-xs uppercase tracking-[0.3em] text-[var(--brand-gold)]">Founder's Note</span>
            <h2 className="mt-3 font-heading text-2xl md:text-3xl font-bold">From J. Martin Solomon, Founder & CEO</h2>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              "Sensetronix was born from a simple belief: great software is the product of great engineering culture. We work shoulder-to-shoulder with our clients — listening, planning, building and supporting — so that every product we ship is something we're proud to put our name on. Whether it's a web platform, a mobile app, a cloud migration, or an AI integration, we treat your business like our own."
            </p>
          </div>
        </Reveal>
      </section>

      <section className="container-x py-16">
        <Reveal>
          <div className="text-center max-w-2xl mx-auto">
            <span className="text-xs uppercase tracking-[0.3em] text-[var(--brand-gold)]">Our Values</span>
            <h2 className="mt-3 font-heading text-3xl md:text-4xl font-bold">What we stand for</h2>
          </div>
        </Reveal>
        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((v, i) => (
            <Reveal key={v.title} delay={i * 0.08}>
              <div className="rounded-2xl border border-border bg-card/60 p-6 h-full hover:-translate-y-1 transition">
                <v.icon className="h-7 w-7 text-[var(--brand-blue)]" />
                <h3 className="mt-4 font-heading font-semibold">{v.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{v.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
