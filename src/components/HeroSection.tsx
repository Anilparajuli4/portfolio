"use client";
import { useEffect, useRef, useState } from "react";
import ParticleCanvas from "./ParticleCanvas";

const roles = [
  "Full-Stack Web Apps",
  "React Native Mobile Apps",
  "Scalable REST APIs",
  "Real-time Systems",
  "Cloud Architectures",
];

const socialLinks = [
  {
    label: "GitHub",
    href: "#",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
        <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    href: "#",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
  {
    label: "Twitter",
    href: "#",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
];

const stats = [
  { label: "Years Exp.", value: 3 },
  { label: "Projects", value: 30 },
  { label: "Tech Stacks", value: 15 },
];

export default function HeroSection() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [animatedStats, setAnimatedStats] = useState([0, 0, 0]);

  // Typewriter effect
  useEffect(() => {
    const current = roles[roleIndex];
    let timeout: NodeJS.Timeout;

    if (!isDeleting) {
      if (displayText.length < current.length) {
        timeout = setTimeout(() => setDisplayText(current.slice(0, displayText.length + 1)), 80);
      } else {
        timeout = setTimeout(() => setIsDeleting(true), 2000);
      }
    } else {
      if (displayText.length > 0) {
        timeout = setTimeout(() => setDisplayText(current.slice(0, displayText.length - 1)), 45);
      } else {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % roles.length);
      }
    }
    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, roleIndex]);

  // Count-up stats
  useEffect(() => {
    const targets = stats.map((s) => s.value);
    const duration = 2000;
    const steps = 60;
    const interval = duration / steps;
    let step = 0;

    const timer = setInterval(() => {
      step++;
      setAnimatedStats(targets.map((t) => Math.min(Math.round((t * step) / steps), t)));
      if (step >= steps) clearInterval(timer);
    }, interval);

    return () => clearInterval(timer);
  }, []);

  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden bg-[#050814]">
      <ParticleCanvas />

      {/* Gradient orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-600/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-500/15 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-indigo-500/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="container mx-auto px-6 max-w-[1200px] relative z-10 pt-24 pb-12">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* LEFT */}
          <div className="flex flex-col gap-6 animate-[fadeInUp_0.8s_ease_forwards]">
            {/* Available badge */}
            <div className="inline-flex items-center gap-2.5 w-fit px-4 py-2 rounded-full border border-green-500/20 bg-green-500/5 text-green-400 text-sm font-medium">
              <span className="w-2 h-2 rounded-full bg-green-400 animate-[badge-pulse_2s_infinite]" />
              Available for new projects
            </div>

            {/* Name & Role */}
            <div>
              <p className="text-[#8892a4] font-mono text-sm mb-2">Hi there, I&apos;m</p>
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold text-white leading-tight tracking-tight">
                Alex <span className="bg-gradient-to-r from-[#6c63ff] to-[#00d4ff] bg-clip-text text-transparent">Kumar</span>
              </h1>
              <div className="mt-3 flex items-center gap-2 text-xl md:text-2xl font-medium text-[#8892a4]">
                <span>I build</span>
                <span className="text-white min-w-[280px]">
                  {displayText}
                  <span className="inline-block w-0.5 h-6 bg-[#6c63ff] ml-0.5 animate-[typing-cursor_1s_infinite]" />
                </span>
              </div>
            </div>

            {/* Desc */}
            <p className="text-[#8892a4] text-lg leading-relaxed max-w-lg">
              Full-Stack Developer crafting high-performance web &amp; mobile applications.
              From pixel-perfect UIs to robust back-end systems — I ship products that scale.
            </p>

            {/* Stats */}
            <div className="flex gap-8 py-4 border-t border-white/5">
              {stats.map((s, i) => (
                <div key={s.label} className="flex flex-col">
                  <span className="text-3xl font-bold text-white">
                    {animatedStats[i]}
                    <span className="text-[#6c63ff]">+</span>
                  </span>
                  <span className="text-sm text-[#8892a4] mt-1">{s.label}</span>
                </div>
              ))}
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap gap-3">
              <a
                href="#projects"
                onClick={(e) => { e.preventDefault(); document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" }); }}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-semibold bg-gradient-to-r from-[#6c63ff] to-[#00d4ff] text-white hover:opacity-90 hover:shadow-xl hover:shadow-purple-500/30 hover:-translate-y-0.5 transition-all duration-300"
              >
                View My Work
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
              <a
                href="#contact"
                onClick={(e) => { e.preventDefault(); document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" }); }}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-semibold border border-white/10 text-white hover:bg-white/5 hover:border-[#6c63ff]/50 hover:-translate-y-0.5 transition-all duration-300"
              >
                Let&apos;s Talk
              </a>
            </div>

            {/* Social */}
            <div className="flex items-center gap-3 pt-2">
              {socialLinks.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="p-2.5 rounded-xl border border-white/8 text-[#8892a4] hover:text-white hover:border-[#6c63ff]/40 hover:bg-[#6c63ff]/10 transition-all duration-200"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* RIGHT — Avatar + Orbits */}
          <div className="flex justify-center lg:justify-end animate-[fadeIn_1.2s_ease_forwards]">
            <div className="relative w-72 h-72 md:w-96 md:h-96">
              {/* Glow rings */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-[#6c63ff]/30 to-[#00d4ff]/20 blur-2xl animate-[float_6s_ease-in-out_infinite]" />
              <div className="absolute inset-4 rounded-full border border-[#6c63ff]/30 animate-[float_6s_ease-in-out_infinite_reverse]" />
              <div className="absolute inset-8 rounded-full border border-[#00d4ff]/20 animate-[float_8s_ease-in-out_infinite]" />

              {/* Avatar */}
              <div className="absolute inset-12 rounded-full overflow-hidden border-2 border-[#6c63ff]/50 shadow-2xl shadow-purple-500/30 animate-[float_6s_ease-in-out_infinite]">
                <div className="w-full h-full bg-gradient-to-br from-[#6c63ff] via-[#4a42cc] to-[#00d4ff] flex items-center justify-center">
                  <span className="text-7xl md:text-8xl select-none">👨‍💻</span>
                </div>
              </div>

              {/* Tech orbit icons */}
              {[
                { icon: "⚛️", label: "React", angle: 0, r: 140 },
                { icon: "🟢", label: "Node.js", angle: 60, r: 140 },
                { icon: "▲", label: "Next.js", angle: 120, r: 140 },
                { icon: "📘", label: "TypeScript", angle: 180, r: 140 },
                { icon: "🍃", label: "MongoDB", angle: 240, r: 140 },
                { icon: "🐘", label: "PostgreSQL", angle: 300, r: 140 },
              ].map((tech) => {
                const rad = (tech.angle * Math.PI) / 180;
                const x = 50 + (tech.r / 4) * Math.cos(rad);
                const y = 50 + (tech.r / 4) * Math.sin(rad);
                return (
                  <div
                    key={tech.label}
                    title={tech.label}
                    className="absolute w-10 h-10 md:w-12 md:h-12 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center rounded-xl bg-[#0d1117]/90 border border-white/10 backdrop-blur shadow-lg text-xl md:text-2xl hover:scale-110 hover:border-[#6c63ff]/50 transition-all duration-200"
                    style={{ left: `${x}%`, top: `${y}%` }}
                  >
                    {tech.icon}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="flex flex-col items-center gap-2 mt-12 text-[#8892a4] animate-bounce">
          <span className="text-xs font-mono">scroll to explore</span>
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </div>
    </section>
  );
}
