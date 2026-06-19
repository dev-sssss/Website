import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { TiltCard } from "@/components/TiltCard";
import { ArrowRight, Code2, Smartphone, Gamepad2, Cloud, Brain, Cog, GraduationCap } from "lucide-react";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services — Web, Mobile, Game, Cloud, AI, DevOps & Training | Sensetronix" },
      { name: "description", content: "Custom Software Development, Web Development, Mobile App Development (Android & iOS), Game Development, AWS Cloud Hosting, Cloud Migration, AI Integrations, DevOps Consulting, ERP, CRM, API Development and Internship & Training Programs." },
      { property: "og:title", content: "Sensetronix Services" },
      { property: "og:description", content: "End-to-end software services: web, mobile, cloud, AI, DevOps, ERP, CRM and training." },
    ],
  }),
  component: Services,
});

const services = [
  {
    icon: Code2,
    title: "Web Development",
    desc: "Custom websites and web apps built with React, Next.js and modern full-stack architectures.",
    items: ["Custom Website Development", "Full Stack Development", "ERP Development", "CRM Development", "Website Maintenance"],
  },
  {
    icon: Smartphone,
    title: "Mobile App Development",
    desc: "Native Android, iOS and cross-platform apps focused on performance and great UX.",
    items: ["Android App Development", "iOS App Development", "React Native / Flutter", "App Store Deployment", "Ongoing Support"],
  },
  {
    icon: Gamepad2,
    title: "Game Development",
    desc: "2D and 3D games for mobile, desktop and web built with Unity and Unreal.",
    items: ["2D / 3D Game Design", "Unity Development", "Multiplayer Backends", "Game Optimization", "Cross-platform Release"],
  },
  {
    icon: Cloud,
    title: "Cloud Solutions",
    desc: "Architect, host and scale on AWS with secure, reliable cloud infrastructure.",
    items: ["AWS Cloud Services", "Cloud Hosting", "Cloud Migration", "Server Management", "Cost Optimization"],
  },
  {
    icon: Brain,
    title: "AI Integrations",
    desc: "Bring AI into your product — LLMs, vision, automation and intelligent workflows.",
    items: ["LLM Integration", "Chatbots & Assistants", "Computer Vision", "Data Pipelines", "AI Strategy"],
  },
  {
    icon: Cog,
    title: "DevOps Services",
    desc: "Modern delivery pipelines, infrastructure-as-code and reliable production operations.",
    items: ["DevOps Consulting", "CI/CD Pipelines", "Infrastructure as Code", "Monitoring & Logging", "Site Reliability"],
  },
  {
    icon: GraduationCap,
    title: "Training & Internships",
    desc: "Industry-ready training and mentor-led internships for aspiring software engineers.",
    items: ["Internship & Training Programs", "Full-stack Bootcamps", "Cloud & DevOps Training", "AI & ML Workshops", "Career Mentorship"],
  },
];

function Services() {
  return (
    <>
      <PageHero
        eyebrow="Our Services"
        title={<>Software services, <span className="text-gradient-brand">end to end</span></>}
        subtitle="From custom software and cloud platforms to AI and training — everything you need to ship and scale modern digital products."
      />

      <section className="container-x py-12 grid lg:grid-cols-2 gap-6">
        {services.map((s, i) => (
          <Reveal key={s.title} delay={(i % 2) * 0.08}>
            <TiltCard className="h-full rounded-2xl border border-border bg-card/60 backdrop-blur p-8 hover:border-[var(--brand-blue)]/60 transition">
              <div className="flex items-start gap-4">
                <div className="h-14 w-14 rounded-xl bg-gradient-to-br from-[var(--brand-blue)]/20 to-[var(--brand-gold)]/20 flex items-center justify-center shrink-0">
                  <s.icon className="h-7 w-7 text-[var(--brand-blue)]" />
                </div>
                <div className="flex-1">
                  <h2 className="font-heading text-2xl font-bold">{s.title}</h2>
                  <p className="mt-2 text-muted-foreground">{s.desc}</p>
                  <ul className="mt-5 grid sm:grid-cols-2 gap-2 text-sm">
                    {s.items.map((it) => (
                      <li key={it} className="flex items-center gap-2 text-muted-foreground">
                        <span className="h-1.5 w-1.5 rounded-full bg-[var(--brand-gold)]" />
                        {it}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </TiltCard>
          </Reveal>
        ))}
      </section>

      <section className="container-x py-16">
        <Reveal>
          <div className="rounded-3xl border border-border bg-gradient-to-br from-[var(--brand-blue)]/15 to-[var(--brand-gold)]/15 p-10 md:p-14 text-center">
            <h2 className="font-heading text-3xl md:text-4xl font-bold">Have a project in mind?</h2>
            <p className="mt-3 text-muted-foreground max-w-xl mx-auto">Get a free consultation and a clear proposal within 24 hours.</p>
            <Link to="/contact" className="mt-7 inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-gradient-to-r from-[var(--brand-blue)] to-[var(--brand-gold)] text-white font-semibold glow-blue">
              Talk to Us <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </Reveal>
      </section>
    </>
  );
}
