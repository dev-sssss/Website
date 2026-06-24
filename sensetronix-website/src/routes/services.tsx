import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { ServicesScrollStack } from "@/components/ServicesScrollStack";
import { ArrowRight } from "lucide-react";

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



function Services() {
  return (
    <>
      <PageHero
        eyebrow="Our Services"
        title={<>Software services, <span className="text-gradient-brand">end to end</span></>}
        subtitle="From custom software and cloud platforms to AI and training — everything you need to ship and scale modern digital products."
      />

      <section className="pt-12">
        <ServicesScrollStack />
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
