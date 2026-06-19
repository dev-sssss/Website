import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/PageHero";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy — Sensetronix Software Services" },
      { name: "description", content: "Read the Sensetronix Software Services privacy policy explaining what data we collect and how we use it." },
    ],
  }),
  component: Privacy,
});

function Privacy() {
  return (
    <>
      <PageHero eyebrow="Legal" title="Privacy Policy" subtitle="Last updated: June 2026" />
      <section className="container-x py-12 max-w-3xl prose-invert">
        <div className="space-y-6 text-muted-foreground text-sm leading-relaxed">
          <p>This Privacy Policy describes how Sensetronix Software Services ("we", "us", or "our") collects, uses, and protects your information when you visit our website or engage with our services.</p>

          <Section title="1. Information We Collect">
            We collect information you provide directly to us such as your name, email address, phone number, and message content when you submit our contact form. We may also collect technical information automatically, including IP address, browser type, and pages visited.
          </Section>
          <Section title="2. How We Use Your Information">
            We use your information to respond to inquiries, provide our services, send project updates, improve our website, and comply with legal obligations. We do not sell your personal data.
          </Section>
          <Section title="3. Cookies">
            We use essential cookies to keep our site functional and analytics cookies to understand usage. You can accept or decline non-essential cookies via the banner shown on your first visit.
          </Section>
          <Section title="4. Data Sharing">
            We do not share your personal information with third parties except trusted service providers (e.g., hosting, analytics) under appropriate confidentiality obligations, or when required by law.
          </Section>
          <Section title="5. Data Security">
            We follow industry best practices to protect your information. However, no method of transmission over the internet is 100% secure.
          </Section>
          <Section title="6. Your Rights">
            You may request access, correction, or deletion of your personal information by contacting us at contact@sssss.co.in.
          </Section>
          <Section title="7. Contact">
            For privacy-related questions, email contact@sssss.co.in or call +91 99309 60089.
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
