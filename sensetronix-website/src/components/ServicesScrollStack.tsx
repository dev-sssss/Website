import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  Code2, Smartphone, Gamepad2, Cloud, Brain, Cog, GraduationCap,
  type LucideIcon,
} from "lucide-react";

interface ServiceSlide {
  icon: LucideIcon;
  title: string;
  desc: string;
  image: string;
  color: string;       // vibrant text color for the header
  colorBg: string;     // matching subtle bg for the header strip
  items?: string[];     // bullet points for deeper detail
}

const services: ServiceSlide[] = [
  {
    icon: Code2,
    title: "Web Development",
    desc: "Custom websites and web apps built with React, Next.js and modern full-stack architectures.",
    image: "/images/services/web-development.png",
    color: "#38BDF8",
    colorBg: "rgba(56,189,248,0.12)",
    items: ["Custom Website Development", "Full Stack Development", "ERP Development", "CRM Development", "Website Maintenance"],
  },
  {
    icon: Smartphone,
    title: "App Development",
    desc: "Native Android, iOS and cross-platform mobile experiences focused on performance.",
    image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=2560&q=100",
    color: "#A78BFA",
    colorBg: "rgba(167,139,250,0.12)",
    items: ["Android App Development", "iOS App Development", "React Native / Flutter", "App Store Deployment", "Ongoing Support"],
  },
  {
    icon: Gamepad2,
    title: "Game Development",
    desc: "2D and 3D games for mobile, desktop and web built with Unity and Unreal.",
    image: "/images/services/game-development.png",
    color: "#FB7185",
    colorBg: "rgba(251,113,133,0.12)",
    items: ["2D / 3D Game Design", "Unity Development", "Multiplayer Backends", "Game Optimization", "Cross-platform Release"],
  },
  {
    icon: Cloud,
    title: "Cloud Solutions",
    desc: "Architect, host and scale on AWS with secure, reliable cloud infrastructure.",
    image: "/images/services/cloud-solutions.png",
    color: "#2DD4BF",
    colorBg: "rgba(45,212,191,0.12)",
    items: ["AWS Cloud Services", "Cloud Hosting", "Cloud Migration", "Server Management", "Cost Optimization"],
  },
  {
    icon: Brain,
    title: "AI Integrations",
    desc: "Bring AI into your product — LLMs, vision, automation and intelligent workflows.",
    image: "/images/services/ai-integrations.png",
    color: "#34D399",
    colorBg: "rgba(52,211,153,0.12)",
    items: ["LLM Integration", "Chatbots & Assistants", "Computer Vision", "Data Pipelines", "AI Strategy"],
  },
  {
    icon: Cog,
    title: "DevOps Services",
    desc: "Modern delivery pipelines, infrastructure-as-code and reliable production operations.",
    image: "/images/services/devops-services.png",
    color: "#FBBF24",
    colorBg: "rgba(251,191,36,0.12)",
    items: ["DevOps Consulting", "CI/CD Pipelines", "Infrastructure as Code", "Monitoring & Logging", "Site Reliability"],
  },
  {
    icon: GraduationCap,
    title: "Training & Interns",
    desc: "Industry-ready training and mentor-led internships for aspiring software engineers.",
    image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=2560&q=100",
    color: "#F472B6",
    colorBg: "rgba(244,114,182,0.12)",
    items: ["Internship Programs", "Full-stack Bootcamps", "Cloud & DevOps Training", "AI & ML Workshops", "Career Mentorship"],
  },
];

const HEADER_H = 36; // height of each "peeking" title strip in px
const NAVBAR_H = 64; // height of the fixed navbar

export function ServicesScrollStack() {
  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <section className="relative">
      {/* Section heading */}
      <div className="text-center max-w-2xl mx-auto px-4 py-16">
        <span className="text-xs uppercase tracking-[0.3em] text-[var(--brand-gold)]">
          What we do
        </span>
        <h2 className="mt-3 font-heading text-3xl md:text-5xl font-bold">
          Services that ship outcomes
        </h2>
        <p className="mt-4 text-muted-foreground">
          From idea to launch — end-to-end software services for ambitious teams.
        </p>
      </div>

      {/* Scroll container */}
      <div
        ref={containerRef}
        style={{ height: `${services.length * 100}vh` }}
        className="relative"
      >
        {services.map((s, i) => (
          <ServiceCard
            key={s.title}
            service={s}
            index={i}
            total={services.length}
            containerRef={containerRef}
          />
        ))}
      </div>
    </section>
  );
}

function ServiceCard({
  service,
  index,
  total,
  containerRef,
}: {
  service: ServiceSlide;
  index: number;
  total: number;
  containerRef: React.RefObject<HTMLDivElement | null>;
}) {
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const cardStart = index / total;
  const cardEnd = (index + 1) / total;

  // Parallax on image
  const imgY = useTransform(scrollYProgress, [cardStart, cardEnd], ["8%", "-8%"]);

  const Icon = service.icon;

  return (
    <div
      className="sticky w-full"
      style={{
        top: `${NAVBAR_H + index * HEADER_H}px`,
        height: `calc(100vh - ${NAVBAR_H + index * HEADER_H}px)`,
        zIndex: index + 1,
      }}
    >
      {/* Full card with solid bg - no bleed through */}
      <div
        className="relative w-full h-full overflow-hidden rounded-3xl"
        style={{ backgroundColor: "#080c14" }}
      >
        {/* === TOP HEADER STRIP with service name (always visible when stacked) === */}
        <div
          className="absolute top-0 left-0 right-0 flex items-center gap-3 px-6 md:px-8 rounded-t-3xl cursor-pointer hover:brightness-125 transition-all duration-300 group"
          style={{
            height: `${HEADER_H}px`,
            backgroundColor: service.colorBg,
            borderBottom: `1px solid ${service.color}22`,
            zIndex: 20,
          }}
          onClick={() => {
            if (containerRef.current) {
              const rect = containerRef.current.getBoundingClientRect();
              const containerAbsoluteTop = rect.top + window.scrollY;
              
              // Mathematically calculate the native offset of this card based on the exact heights of previous cards
              const vh = window.innerHeight;
              const nativeOffset = index * (vh - NAVBAR_H) - HEADER_H * (index * (index - 1) / 2);
              
              // The point where this card natively reaches its sticky position
              const stickyTop = NAVBAR_H + index * HEADER_H;
              const targetY = containerAbsoluteTop + nativeOffset - stickyTop;
              
              window.scrollTo({
                top: targetY,
                behavior: "smooth"
              });
            }
          }}
        >
          <Icon className="h-5 w-5 shrink-0 group-hover:scale-110 transition-transform duration-300" style={{ color: service.color }} />
          <span
            className="font-heading text-base md:text-lg font-bold tracking-wide uppercase"
            style={{ color: service.color }}
          >
            {service.title}
          </span>
        </div>

        {/* === BACKGROUND IMAGE with parallax === */}
        <motion.div
          className="absolute inset-0"
          style={{ y: imgY, top: `${HEADER_H}px` }}
        >
          <img
            src={service.image}
            alt={service.title}
            className="w-full h-[120%] object-cover"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-[#080c14]/60 backdrop-blur-[2px]" />
        </motion.div>

        <div
          className="absolute inset-0 flex flex-col items-center justify-center p-6 md:p-8"
          style={{ zIndex: 10, top: `${HEADER_H}px` }}
        >
          <div className="relative max-w-5xl w-full flex flex-col items-center text-center">

            <div className="flex flex-col items-center gap-4 mb-4">
              <div
                className="h-16 w-16 md:h-20 md:w-20 rounded-2xl flex items-center justify-center backdrop-blur-md border shadow-[0_0_30px_rgba(0,0,0,0.3)]"
                style={{
                  backgroundColor: `${service.color}20`,
                  borderColor: `${service.color}40`,
                }}
              >
                <Icon className="h-8 w-8 md:h-10 md:w-10" style={{ color: service.color }} />
              </div>
              <h3 className="font-heading text-4xl md:text-5xl lg:text-7xl font-bold text-white drop-shadow-xl leading-tight">
                {service.title}
              </h3>
            </div>
            <p className="text-lg md:text-xl lg:text-2xl text-white/90 leading-relaxed max-w-3xl drop-shadow-lg font-medium">
              {service.desc}
            </p>

            {service.items && (
              <ul className="mt-6 flex flex-wrap justify-center gap-x-6 gap-y-3 text-base md:text-lg lg:text-xl max-w-4xl">
                {service.items.map((it) => (
                  <li key={it} className="flex items-center gap-2.5 text-white">
                    <span 
                      className="h-2.5 w-2.5 rounded-full shrink-0 shadow-lg" 
                      style={{ backgroundColor: service.color, boxShadow: `0 0 10px ${service.color}` }} 
                    />
                    <span className="drop-shadow-md">{it}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
