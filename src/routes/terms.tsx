import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/PageHero";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: "Terms & Conditions — Sensetronix Software Services" },
      { name: "description", content: "Terms and conditions governing the use of the Sensetronix Software Services website and services." },
    ],
  }),
  component: Terms,
});

function Terms() {
  return (
    <>
      <PageHero eyebrow="Legal" title="Terms & Conditions" subtitle="Last updated: June 2026" />
      <section className="container-x py-12 max-w-3xl">
        <div className="space-y-6 text-muted-foreground text-sm leading-relaxed">
          <p>By accessing this website or engaging with Sensetronix Software Services, you agree to the following terms.</p>

          <Section title="1. Use of Website">
            Content on this site is provided for general information about our services. You agree not to misuse the site, attempt to disrupt its operation, or use it for unlawful purposes.
          </Section>
          <Section title="2. Intellectual Property">
            All content, branding, designs and code on this site are the property of Sensetronix Software Services and protected by applicable IP laws. You may not reproduce or redistribute without written permission.
          </Section>
          <Section title="3. Services & Engagements">
            Project scope, deliverables, timelines and pricing are governed by individual proposals or contracts signed with the client. This website does not constitute a binding offer.
          </Section>
          <Section title="4. Limitation of Liability">
            To the maximum extent permitted by law, Sensetronix Software Services is not liable for any indirect, incidental or consequential damages arising from use of this website.
          </Section>
          <Section title="5. Third-Party Links">
            We may link to third-party sites for convenience. We are not responsible for the content or practices of those sites.
          </Section>
          <Section title="6. Changes">
            We may update these terms from time to time. Continued use of the site after changes constitutes acceptance of the updated terms.
          </Section>
          <Section title="7. Governing Law">
            These terms are governed by the laws of India. Any disputes are subject to the exclusive jurisdiction of courts in India.
          </Section>
          <Section title="8. Contact">
            Questions about these terms? Email contact@sssss.co.in or call +91 99309 60089.
          </Section>
        </div>
      </section>
    </>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="font-heading text-lg font-bold text-foreground mb-2">{title}</h2>
      <p>{children}</p>
    </div>
  );
}
