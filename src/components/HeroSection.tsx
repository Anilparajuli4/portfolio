"use client";
import Image from "next/image";
import anilPhoto from "../../public/anil_parajuli.jpg";

export default function HeroSection() {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="home" className="relative pt-24 sm:pt-28 pb-16 overflow-hidden">
      {/* Background organic contour accent lines */}
      <div className="absolute right-0 top-0 w-96 h-96 pointer-events-none opacity-40">
        <svg viewBox="0 0 400 400" fill="none" className="w-full h-full text-[#1B4D3E]/15">
          <path d="M50 350 C 150 150, 250 300, 380 80" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 4" />
          <path d="M80 380 C 180 180, 280 280, 400 120" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      </div>

      <div className="container relative z-10">
        <div className="grid md:grid-cols-12 gap-8 lg:gap-10 items-center">

          {/* LEFT: Text & CTAs (7 cols) */}
          <div className="md:col-span-7 flex flex-col items-start gap-5">
            <div>
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold text-[#111827] tracking-tight leading-[1.08]">
                Anil Parajuli
              </h1>
              <p className="text-2xl sm:text-3xl font-bold text-[#1B4D3E] mt-2">
                Full-Stack Web Developer
              </p>
            </div>

            <p className="text-[#4B5563] text-base sm:text-lg leading-relaxed max-w-lg font-normal">
              I build high-performance web applications that solve real-world problems and deliver great user experiences.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <button
                onClick={() => scrollTo("projects")}
                className="btn-green-pill"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
                View My Work
              </button>
              <a
                href="/resume.pdf"
                download
                className="btn-outline-pill"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
                Download CV
              </a>
            </div>

            {/* Social Icons */}
            <div className="flex items-center gap-5 pt-3 text-[#111827]">
              <a
                href="https://github.com/Anilparajuli4"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub Profile"
                className="hover:text-[#1B4D3E] transition-colors"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                </svg>
              </a>
              <a
                href="https://www.linkedin.com/in/anil-parajuli-394168287/"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn Profile"
                className="hover:text-[#1B4D3E] transition-colors"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
              </a>
              <a
                href="https://x.com"
                target="_blank"
                rel="noreferrer"
                aria-label="X Profile"
                className="hover:text-[#1B4D3E] transition-colors"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
            </div>
          </div>

          {/* RIGHT: Photo with Organic Background & Doodles (5 cols) */}
          <div className="md:col-span-5 relative flex justify-center md:justify-end">
            <div className="relative w-[280px] sm:w-[320px] md:w-[350px] lg:w-[380px]">

              {/* Organic Sage/Green Shape Behind Portrait */}
              <div
                className="absolute inset-0 -top-6 -right-6 rounded-[45%_55%_65%_35%/45%_45%_55%_55%] bg-[#DDE9E3]/70 -z-10"
                style={{ transform: "rotate(-3deg)" }}
              />

              {/* Sparkle doodle top-left */}
              <div className="absolute -top-5 left-4 text-[#1B4D3E] select-none z-20">
                <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" d="M12 2v5M4.93 5.93l3.54 3.54M20.07 5.93l-3.54 3.54" />
                </svg>
              </div>

              {/* Curved doodle arrow with "Turning ideas into scalable solutions" */}
              <div className="absolute -top-8 -right-12 sm:-right-16 z-20 hidden sm:flex flex-col items-center select-none pointer-events-none">
                <div className="text-right font-medium text-[13px] leading-tight text-[#111827] max-w-[120px] font-sans">
                  Turning ideas into scalable solutions
                </div>
                <svg className="w-14 h-12 text-[#1B4D3E] mt-1 -rotate-12" viewBox="0 0 100 80" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                  <path d="M75 10 C 60 50, 45 40, 20 60" />
                  <path d="M30 65 L 18 60 L 22 48" />
                </svg>
              </div>

              {/* Developer Portrait */}
              <div className="relative w-full aspect-[4/4.8] rounded-3xl overflow-hidden shadow-[0_8px_30px_rgba(0,0,0,0.06)] border border-[#E5E7EB] bg-white">
                <Image
                  src={anilPhoto}
                  alt="Anil Parajuli - Full-Stack Web Developer"
                  priority
                  className="w-full h-full object-cover object-top"
                />
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
