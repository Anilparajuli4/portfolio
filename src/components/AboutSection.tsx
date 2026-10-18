"use client";
import { useEffect, useRef } from "react";

const highlights = [
  { icon: "⚡", text: "Fast & performant code is my standard" },
  { icon: "🏗️", text: "Clean architecture & SOLID principles" },
  { icon: "🚀", text: "Agile mindset — ship fast & iterate" },
  { icon: "🤝", text: "Team player & open-source contributor" },
];

const cards = [
  {
    icon: "🌐",
    title: "Web Development",
    desc: "Modern, responsive web apps with React, Next.js and TypeScript delivering exceptional user experiences.",
  },
  {
    icon: "📱",
    title: "Mobile Development",
    desc: "Cross-platform iOS & Android apps using React Native with native performance and beautiful UI.",
  },
  {
    icon: "⚙️",
    title: "Back-End Engineering",
    desc: "Robust REST & GraphQL APIs with Node.js, NestJS, Express following clean architecture patterns.",
  },
  {
    icon: "🗄️",
    title: "Database Design",
    desc: "Schema design and optimization for PostgreSQL, MongoDB with Prisma — ensuring data integrity.",
  },
];

export default function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.1 }
    );
    const reveals = sectionRef.current?.querySelectorAll(".reveal");
    reveals?.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" ref={sectionRef} className="section py-24 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute right-0 top-0 w-64 h-64 bg-purple-600/5 rounded-full blur-[80px] pointer-events-none" />

      <div className="container mx-auto px-6 max-w-[1200px]">
        <div className="mb-14">
          <span className="font-mono text-sm text-[#6c63ff] tracking-widest block mb-3">01. About Me</span>
          <h2 className="text-4xl md:text-5xl font-bold text-white">The Developer Behind the Code</h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* TEXT */}
          <div className="reveal flex flex-col gap-5">
            <p className="text-lg text-[#8892a4] leading-relaxed">
              I&apos;m a passionate{" "}
              <span className="text-white font-semibold">Full-Stack Software Developer</span>{" "}
              with over 3 years of hands-on experience building scalable web and mobile applications.
            </p>
            <p className="text-[#8892a4] leading-relaxed">
              My journey started with front-end development and evolved into deep expertise in full-stack engineering — from
              architecting RESTful &amp; GraphQL APIs, designing relational and non-relational databases, to deploying
              production-grade cloud infrastructure.
            </p>
            <p className="text-[#8892a4] leading-relaxed">
              I love transforming complex problems into elegant, user-friendly solutions. Whether it&apos;s a real-time
              dashboard, a cross-platform mobile app, or a microservices architecture — I bring the same level of
              care and craftsmanship to every project.
            </p>

            {/* Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-2">
              {highlights.map((h) => (
                <div
                  key={h.text}
                  className="flex items-start gap-3 px-4 py-3 rounded-xl bg-white/3 border border-white/5 hover:border-[#6c63ff]/30 transition-all duration-200"
                >
                  <span className="text-lg mt-0.5">{h.icon}</span>
                  <span className="text-sm text-[#8892a4]">{h.text}</span>
                </div>
              ))}
            </div>

            {/* CTA */}
            <a
              href="#contact"
              onClick={(e) => { e.preventDefault(); document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" }); }}
              className="mt-2 inline-flex items-center gap-2 px-6 py-3 w-fit rounded-full font-semibold border border-[#6c63ff]/40 text-[#6c63ff] hover:bg-[#6c63ff]/10 hover:-translate-y-0.5 transition-all duration-300"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 10v6m0 0l-3-3m3 3l3-3M3 17V7a2 2 0 012-2h6l2 2h6a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
              </svg>
              Download CV
            </a>
          </div>

          {/* CARDS */}
          <div className="reveal grid grid-cols-1 sm:grid-cols-2 gap-4">
            {cards.map((card, i) => (
              <div
                key={card.title}
                className="glass-card p-5 flex flex-col gap-3 group cursor-default"
                style={{ transitionDelay: `${i * 0.1}s` }}
              >
                <span className="text-3xl">{card.icon}</span>
                <h3 className="text-white font-semibold text-base group-hover:text-[#6c63ff] transition-colors">{card.title}</h3>
                <p className="text-sm text-[#8892a4] leading-relaxed">{card.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
