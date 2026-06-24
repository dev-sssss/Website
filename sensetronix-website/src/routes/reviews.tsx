import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { Quote, Star } from "lucide-react";

export const Route = createFileRoute("/reviews")({
  head: () => ({
    meta: [
      { title: "Customer Reviews — Sensetronix Software Services" },
      { name: "description", content: "What our clients say about working with Sensetronix Software Services across web, mobile, cloud and AI projects." },
      { property: "og:title", content: "Customer Reviews | Sensetronix" },
      { property: "og:description", content: "Honest feedback from clients we've shipped great software with." },
    ],
  }),
  component: Reviews,
});

const reviews = [
  { name: "Priya R.", role: "Product Lead, FinTech Startup", text: "Sensetronix shipped our web platform in record time. The engineering quality and communication were outstanding throughout the project.", stars: 5 },
  { name: "Ahmed K.", role: "CTO, SaaS Company", text: "Their AWS migration playbook saved us months. Zero downtime, lower bills, and a much more reliable production environment.", stars: 5 },
  { name: "Sneha M.", role: "Founder, EdTech", text: "From the mobile app to AI features, the team delivered exactly what we needed. They feel like an extension of our own team.", stars: 5 },
  { name: "David L.", role: "Head of Engineering", text: "Excellent DevOps work. CI/CD pipelines, monitoring and IaC were all set up with clean, maintainable code.", stars: 5 },
  { name: "Ravi T.", role: "CEO, Logistics Platform", text: "Custom ERP that fits our workflow perfectly. The team understood the business problem before writing a single line of code.", stars: 5 },
  { name: "Meera S.", role: "Intern, Cohort 2025", text: "The internship program was hands-on and intense. I shipped real features and learned more in 12 weeks than in a semester.", stars: 5 },
];

function Reviews() {
  return (
    <>
      <PageHero
        eyebrow="Reviews"
        title={<>Trusted by teams who <span className="text-gradient-brand">ship great software</span></>}
        subtitle="Real feedback from the founders, product leaders and engineers we've worked with."
      />

      <section className="container-x py-12 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {reviews.map((r, i) => (
          <Reveal key={r.name} delay={(i % 3) * 0.08}>
            <div className="h-full rounded-2xl border border-border bg-card/60 backdrop-blur p-7 hover:-translate-y-1 transition">
              <Quote className="h-7 w-7 text-[var(--brand-gold)]" />
              <p className="mt-4 text-sm leading-relaxed">{r.text}</p>
              <div className="mt-5 flex items-center gap-1">
                {Array.from({ length: r.stars }).map((_, j) => (
                  <Star key={j} className="h-4 w-4 fill-[var(--brand-gold)] text-[var(--brand-gold)]" />
                ))}
              </div>
              <div className="mt-4 pt-4 border-t border-border">
                <p className="font-semibold">{r.name}</p>
                <p className="text-xs text-muted-foreground">{r.role}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </section>
    </>
  );
}
