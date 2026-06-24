import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { Calendar, Clock } from "lucide-react";

export const Route = createFileRoute("/blog")({
  head: () => ({
    meta: [
      { title: "Blog — Insights on Software, Cloud, AI & DevOps | Sensetronix" },
      { name: "description", content: "Articles and insights from the Sensetronix team on software development, cloud, AI, DevOps and engineering culture." },
      { property: "og:title", content: "Sensetronix Blog" },
      { property: "og:description", content: "Insights on software engineering, cloud, AI and DevOps." },
    ],
  }),
  component: Blog,
});

const posts = [
  { category: "Cloud", title: "Migrating Monoliths to AWS Without Downtime", excerpt: "A practical playbook for moving legacy workloads to AWS with zero customer-impacting downtime.", date: "Coming soon", read: "8 min" },
  { category: "AI", title: "Choosing the Right LLM for Your Product", excerpt: "How to evaluate model quality, cost and latency when integrating large language models.", date: "Coming soon", read: "6 min" },
  { category: "DevOps", title: "CI/CD Patterns That Actually Scale", excerpt: "From simple GitHub Actions to multi-environment promotions — patterns that grow with your team.", date: "Coming soon", read: "10 min" },
  { category: "Mobile", title: "Native vs Cross-Platform in 2026", excerpt: "Where Flutter, React Native and native development each shine — and when to choose what.", date: "Coming soon", read: "7 min" },
  { category: "Web", title: "Performance Budgets for Modern Web Apps", excerpt: "How to set and enforce performance budgets so your app stays fast as it grows.", date: "Coming soon", read: "5 min" },
  { category: "Training", title: "Inside Our Internship Program", excerpt: "What we teach, how we mentor, and how our interns ship production code.", date: "Coming soon", read: "4 min" },
];

function Blog() {
  return (
    <>
      <PageHero
        eyebrow="Blog"
        title={<>Insights from the <span className="text-gradient-brand">engineering bench</span></>}
        subtitle="Notes, playbooks and ideas from the Sensetronix team — more articles arriving soon."
      />

      <section className="container-x py-12 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {posts.map((p, i) => (
          <Reveal key={p.title} delay={(i % 3) * 0.08}>
            <article className="group h-full rounded-2xl border border-border bg-card/60 backdrop-blur overflow-hidden hover:border-[var(--brand-blue)]/60 transition">
              <div className="relative aspect-[16/9] overflow-hidden bg-gradient-to-br from-[var(--brand-blue)]/20 via-card to-[var(--brand-gold)]/20">
                <div className="absolute inset-0 bg-grid opacity-30" />
                <span className="absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-semibold bg-background/80 backdrop-blur">
                  {p.category}
                </span>
                <span className="absolute top-3 right-3 px-3 py-1 rounded-full text-xs font-semibold bg-[var(--brand-gold)]/90 text-black">
                  Coming Soon
                </span>
              </div>
              <div className="p-6">
                <h3 className="font-heading text-xl font-semibold group-hover:text-[var(--brand-blue)] transition">{p.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground line-clamp-3">{p.excerpt}</p>
                <div className="mt-5 flex items-center gap-4 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1.5"><Calendar className="h-3.5 w-3.5" /> {p.date}</span>
                  <span className="flex items-center gap-1.5"><Clock className="h-3.5 w-3.5" /> {p.read}</span>
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </section>

      <section className="container-x py-16 text-center">
        <Reveal>
          <p className="text-muted-foreground">More articles arriving soon. Subscribe via our contact page to be notified.</p>
        </Reveal>
      </section>
    </>
  );
}
