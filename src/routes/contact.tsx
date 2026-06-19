import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import { useState, type FormEvent } from "react";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Sensetronix Software Services" },
      { name: "description", content: "Get in touch with Sensetronix Software Services. Email contact@sssss.co.in or call +91 99309 60089 for software development, cloud, AI and DevOps services." },
      { property: "og:title", content: "Contact Sensetronix" },
      { property: "og:description", content: "Let's build something great together." },
    ],
  }),
  component: Contact,
});

function Contact() {
  const [sent, setSent] = useState(false);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const body = `Name: ${f.get("name")}\nEmail: ${f.get("email")}\nPhone: ${f.get("phone")}\nService: ${f.get("service")}\n\nMessage:\n${f.get("message")}`;
    window.location.href = `mailto:contact@sssss.co.in?subject=${encodeURIComponent("New project inquiry from " + f.get("name"))}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title={<>Let's start a <span className="text-gradient-brand">conversation</span></>}
        subtitle="Tell us about your project — we'll respond within one business day."
      />

      <section className="container-x py-12 grid lg:grid-cols-5 gap-8">
        <Reveal className="lg:col-span-2">
          <div className="rounded-2xl border border-border bg-card/60 backdrop-blur p-8 h-full space-y-6">
            <div>
              <h2 className="font-heading text-2xl font-bold">Reach us directly</h2>
              <p className="mt-2 text-sm text-muted-foreground">Prefer email or phone? We're here.</p>
            </div>
            <a href="mailto:contact@sssss.co.in" className="flex items-start gap-4 group">
              <div className="h-11 w-11 rounded-lg bg-[var(--brand-blue)]/15 flex items-center justify-center shrink-0 group-hover:scale-110 transition">
                <Mail className="h-5 w-5 text-[var(--brand-blue)]" />
              </div>
              <div>
                <p className="text-xs uppercase tracking-widest text-muted-foreground">Email</p>
                <p className="font-medium">contact@sssss.co.in</p>
              </div>
            </a>
            <a href="tel:+919930960089" className="flex items-start gap-4 group">
              <div className="h-11 w-11 rounded-lg bg-[var(--brand-gold)]/15 flex items-center justify-center shrink-0 group-hover:scale-110 transition">
                <Phone className="h-5 w-5 text-[var(--brand-gold)]" />
              </div>
              <div>
                <p className="text-xs uppercase tracking-widest text-muted-foreground">Phone</p>
                <p className="font-medium">+91 99309 60089</p>
              </div>
            </a>
            <div className="flex items-start gap-4">
              <div className="h-11 w-11 rounded-lg bg-muted flex items-center justify-center shrink-0">
                <MapPin className="h-5 w-5 text-muted-foreground" />
              </div>
              <div>
                <p className="text-xs uppercase tracking-widest text-muted-foreground">Founder</p>
                <p className="font-medium">J. Martin Solomon — CEO</p>
              </div>
            </div>
            <div className="rounded-xl border border-border bg-background/50 p-4 text-sm text-muted-foreground">
              Hours: Mon–Sat, 10:00 AM – 7:00 PM IST
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.1} className="lg:col-span-3">
          <form onSubmit={onSubmit} className="rounded-2xl border border-border bg-card/60 backdrop-blur p-8 space-y-5">
            <div className="grid sm:grid-cols-2 gap-5">
              <Field label="Name" name="name" required />
              <Field label="Email" name="email" type="email" required />
            </div>
            <div className="grid sm:grid-cols-2 gap-5">
              <Field label="Phone" name="phone" type="tel" />
              <div>
                <label className="block text-xs uppercase tracking-widest text-muted-foreground mb-2">Service</label>
                <select name="service" className="w-full rounded-lg border border-border bg-background px-4 py-3 text-sm focus:border-[var(--brand-blue)] focus:outline-none">
                  <option>Web Development</option>
                  <option>App Development</option>
                  <option>Game Development</option>
                  <option>Cloud Solutions</option>
                  <option>AI Integrations</option>
                  <option>DevOps</option>
                  <option>Training & Internship</option>
                  <option>Other</option>
                </select>
              </div>
            </div>
            <div>
              <label className="block text-xs uppercase tracking-widest text-muted-foreground mb-2">Message</label>
              <textarea name="message" rows={6} required className="w-full rounded-lg border border-border bg-background px-4 py-3 text-sm focus:border-[var(--brand-blue)] focus:outline-none resize-none" placeholder="Tell us about your project, goals and timeline..." />
            </div>
            <button type="submit" className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-lg bg-gradient-to-r from-[var(--brand-blue)] to-[var(--brand-gold)] text-white font-semibold glow-blue hover:opacity-90 transition">
              <Send className="h-4 w-4" /> Send Message
            </button>
            {sent && <p className="text-sm text-[var(--brand-gold)]">Your email client should have opened. If not, email us at contact@sssss.co.in directly.</p>}
          </form>
        </Reveal>
      </section>
    </>
  );
}

function Field({ label, name, type = "text", required }: { label: string; name: string; type?: string; required?: boolean }) {
  return (
    <div>
      <label className="block text-xs uppercase tracking-widest text-muted-foreground mb-2">{label}{required && " *"}</label>
      <input type={type} name={name} required={required} className="w-full rounded-lg border border-border bg-background px-4 py-3 text-sm focus:border-[var(--brand-blue)] focus:outline-none" />
    </div>
  );
}
