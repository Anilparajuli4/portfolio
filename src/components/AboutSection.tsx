"use client";
import { useEffect, useRef } from "react";

const services = [
  { icon: "◈", title: "Web Development", desc: "Responsive, accessible web apps with React, Next.js, and TypeScript." },
  { icon: "◉", title: "Mobile Engineering", desc: "Cross-platform iOS and Android applications with React Native." },
  { icon: "◆", title: "Back-End Architecture", desc: "High-throughput REST and GraphQL APIs with Node.js and NestJS." },
  { icon: "▣", title: "Database & Cloud", desc: "PostgreSQL, MongoDB, and Prisma with Docker containerization on AWS." },
];

const traits = [
  "Clean, maintainable architecture",
  "SOLID and DRY engineering principles",
  "Iterative, product-driven mindset",
  "Strict type-safety & automated testing",
];

export default function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add("visible"); }),
      { threshold: 0.1 }
    );
    sectionRef.current?.querySelectorAll(".reveal").forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  return (
    <section id="about" ref={sectionRef} className="section bg-[#F5F1EA] border-t border-[#D9D3C7]">
      <div className="container">
        {/* Header */}
        <div className="mb-12 reveal">
          <div className="inline-flex items-center gap-2 mb-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#2F5D50]" />
            <span className="section-tag">About Me</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#222222]">
            The engineer behind the software
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Text */}
          <div className="reveal flex flex-col gap-5">
            <p className="text-[#5A6360] text-base leading-relaxed">
              I&apos;m a <span className="text-[#222222] font-semibold">Full-Stack Developer</span> with 3+ years of experience building and shipping reliable web and mobile applications from concept to production.
            </p>
            <p className="text-[#5A6360] text-base leading-relaxed">
              My core focus is full-lifecycle product delivery: architecting performant REST APIs, designing normalized relational schemas, and engineering responsive, accessible user interfaces with clean state management.
            </p>

            {/* Traits */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-1">
              {traits.map((t) => (
                <div key={t} className="flex items-center gap-2.5 text-sm font-medium text-[#222222]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#2F5D50] shrink-0" />
                  {t}
                </div>
              ))}
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap gap-3 mt-3">
              <a
                href="#contact"
                onClick={(e) => { e.preventDefault(); document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" }); }}
                className="btn-primary"
              >
                Get In Touch
              </a>
              <a href="/resume.pdf" download className="btn-ghost">
                Download CV
              </a>
            </div>
          </div>

          {/* Service cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 reveal">
            {services.map((s) => (
              <div key={s.title} className="card p-5 flex flex-col gap-2.5 shadow-xs">
                <span className="text-sm w-8 h-8 rounded-md flex items-center justify-center shrink-0 bg-[#2F5D50]/8 border border-[#2F5D50]/15 text-[#2F5D50]">
                  {s.icon}
                </span>
                <h3 className="text-[#222222] text-sm font-semibold mt-1">{s.title}</h3>
                <p className="text-xs text-[#5A6360] leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
