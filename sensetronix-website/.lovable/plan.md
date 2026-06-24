
# Sensetronix Software Services — Website Plan

A modern, animation-rich corporate website for Sensetronix Software Services, built with React (TanStack Start) + Tailwind CSS. Heavy use of Framer Motion for entrance, scroll, hover, and parallax effects. Dark/light theme toggle. Logo-driven landing.

## Brand System

- **Colors (from logo):** Deep blue `#1E88E5` (primary), Golden yellow `#E0A815` (accent), White/Off-white surfaces for light theme, near-black `#0A0F1C` for dark theme.
- **Typography:**
  - Wordmark "SENSETRONIX" → Ethnocentric font (loaded via Google Fonts / CDN link in `__root.tsx` head).
  - Headings → Space Grotesk (modern tech feel).
  - Body → Inter.
- **Tagline (proposed):** *"Engineering Tomorrow's Software, Today."*
  - Alternates I can swap in: "Code. Cloud. Create." / "Where Ideas Become Software."
- **Logo:** Uploaded circuit-brain SVG used on landing hero (with animated circuit pulses), nav, and footer.

## Site Map (Routes)

```
/                → Home (logo hero landing + sections)
/about           → About us, vision, mission, why-us
/services        → 7 service cards + detail sections
/blog            → Placeholder blog grid (3-4 dummy posts, "coming soon" ribbon)
/reviews         → Customer reviews / testimonials carousel
/contact         → Contact form (client-side only, mailto fallback) + info
/privacy         → Privacy Policy
/terms           → Terms & Conditions
```

Plus a persistent **cookie consent banner** (localStorage dismiss) and **theme toggle** in the navbar.

## Page-by-Page Content

### Home (`/`)
1. **Landing hero** — animated logo center stage, circuit lines pulse outward (SVG + Framer Motion), wordmark "SENSETRONIX" in Ethnocentric fades in below, tagline, two CTAs (Explore Services, Contact Us). Parallax background grid + floating gradient orbs.
2. **About strip** — 3 stats counters (Projects, Clients, Interns Trained).
3. **Services preview** — 7 animated cards (3D tilt on hover) for Web Dev, App Dev, Game Dev, Cloud, AI Integrations, DevOps, Training.
4. **Why Sensetronix** — 4 feature blocks with scroll-reveal.
5. **Process timeline** — Discover → Design → Develop → Deploy → Support (animated vertical line).
6. **Testimonials teaser** — 2-3 reviews.
7. **CTA banner** — "Let's build something great."

### About (`/about`)
- Company intro, founder note (J. Martin Solomon, CEO), Vision, Mission, Core Values grid, journey timeline. No team member section.

### Services (`/services`)
- Detailed section per service: Web Development, App Development (Android/iOS), Game Development, Cloud Solutions (AWS), AI Integrations, DevOps, Internship & Training. Each includes sub-offerings (ERP, CRM, API, Full-stack, Migration, Server Mgmt, Maintenance) for SEO keyword coverage.

### Blog (`/blog`)
- Placeholder grid: 4 dummy article cards with category, title, excerpt, "Coming soon" badge. Structure ready for real posts later.

### Reviews (`/reviews`)
- Auto-rotating testimonial carousel + grid of review cards (placeholder content).

### Contact (`/contact`)
- Form (name, email, phone, service, message) — client-only, opens `mailto:contact@sssss.co.in` on submit (no API key, no backend per request).
- Sidebar: Phone 9930960089, Email, address placeholder, hours, embedded map iframe (optional, generic location).

### Legal
- `/privacy`, `/terms` — standard professional templates filled with company name & contact.

## Animations & Effects

- **Framer Motion** for: page transitions, scroll-reveal (`whileInView`), staggered children, hero logo intro.
- **Parallax** on hero background and section dividers (transform on scroll Y).
- **3D tilt cards** for services (mouse-position based rotateX/rotateY).
- **Animated SVG circuits** radiating from logo on landing.
- **Marquee** of tech stack logos (React, Node, AWS, Docker, K8s, Unity, TensorFlow, etc.).
- **Cursor-following gradient glow** on hero (subtle).
- **Counter animations** for stats.

## Theme Toggle

- Tailwind v4 `dark` variant via `.dark` class on `<html>`.
- Toggle button in navbar; preference persisted in `localStorage`; respects `prefers-color-scheme` on first load.
- All colors via semantic CSS tokens in `src/styles.css` (no hardcoded `bg-white`/`bg-black` in components).

## SEO

- Per-route `head()` with unique title, meta description, og:title, og:description targeting the keyword list (Software Development Company, Web/Mobile/Game Dev, Cloud, DevOps, AWS, AI, Training, ERP/CRM/API, etc.).
- Semantic HTML, single H1 per page, alt text, JSON-LD Organization schema on home.
- `robots.txt` + `sitemap.xml` with all routes.
- No Google Analytics yet (per your note).

## Cookie Consent

- Bottom banner with Accept / Decline, stores choice in localStorage, links to `/privacy`.

## Tech / Structure

```
src/
  routes/
    __root.tsx              (nav, footer, theme provider, cookie banner, font links)
    index.tsx               (home)
    about.tsx
    services.tsx
    blog.tsx
    reviews.tsx
    contact.tsx
    privacy.tsx
    terms.tsx
  components/
    Navbar.tsx, Footer.tsx, ThemeToggle.tsx, CookieBanner.tsx
    LogoHero.tsx, ServiceCard.tsx, TiltCard.tsx, Counter.tsx
    TestimonialCarousel.tsx, Marquee.tsx, ParallaxSection.tsx
    AnimatedLogoSVG.tsx
  assets/
    logo.png (from upload, via lovable-assets)
  styles.css                (tokens for blue/yellow brand, dark/light)
```

- Add `framer-motion` dependency.
- Load Ethnocentric (via CDN like fontesk/cdnfonts) + Space Grotesk + Inter through `<link>` in `__root.tsx` head (never `@import` remote in CSS per Tailwind v4 rules).
- Upload logo as Lovable Asset (CDN pointer) rather than committing the binary.

## Out of Scope (per your message)

- No login/signup, no payments, no third-party APIs.
- No backend / Lovable Cloud — contact form uses `mailto:`.
- No real blog posts yet (placeholder structure only).
- No team section.
- No Google Analytics ID (can add later).
- No SSL config (handled by hosting).

## Open Question

Tagline — I've proposed **"Engineering Tomorrow's Software, Today."** Happy to swap to another. Approve the plan as-is and I'll use this tagline; reply with a different line if you'd prefer.
