"use client";

interface Role {
  title: string;
  company: string;
  period: string;
  location: string;
  bullets: string[];
}

const experiences: Role[] = [
  {
    title: "Full-Stack Web App Developer",
    company: "AndMine",
    period: "2024 – Present · 2 yrs",
    location: "Remote · Melbourne, Australia-based team",
    bullets: [
      "Engineered and shipped end-to-end production web applications including The Crash Guys Claim Tracker and BSquare Eatery platform.",
      "Boosted application responsiveness and load speeds by 40%* utilizing modern Next.js architecture, optimized indexing, and efficient query caching.",
      "Collaborated closely with cross-functional teams and product designers to implement scalable RESTful APIs, secure state management, and reliable integrations.",
    ],
  },
  {
    title: "Frontend Developer",
    company: "Pixxi Craft Studio",
    period: "Feb 2022 – Apr 2023 · 1 yr 3 mos",
    location: "Butwal, Nepal",
    bullets: [
      "Built dynamic, accessible client web portals and marketing sites using React, TypeScript, and modern responsive CSS frameworks.",
      "Translated Figma design specifications into reusable, pixel-perfect UI component libraries adhering to WCAG AA accessibility standards.",
      "Optimized asset pipelines and core web vitals, reducing overall bundle size and improving initial page render times by 35%*.",
    ],
  },
];

export default function ExperienceSection() {
  return (
    <section id="experience" className="section pt-4 pb-14">
      <div className="container">
        {/* Section Header */}
        <div className="mb-8">
          <div className="section-kicker">
            <span className="w-4 h-0.5 bg-[#1B4D3E] dark:bg-[#34D399]" />
            Experience &amp; Education
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#111827] dark:text-[#F0FDF4] mt-1.5">
            Professional Experience &amp; Academic Background
          </h2>
          <p className="text-[#5A6360] dark:text-[#94A79F] text-sm mt-1">
            Proven engineering contributions in production and foundational academic training.
          </p>
        </div>

        {/* 2-Column Grid: Restructured Experience (8 cols) & Compact Education Card (4 cols) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">

          {/* Left: Restructured Experience with Connected Timeline (8 cols) */}
          <div className="lg:col-span-8 card-white p-6 sm:p-7 flex flex-col justify-between">
            <div className="relative pl-6 sm:pl-7 space-y-7">
              {/* Short Timeline Connecting Line */}
              <div className="absolute left-[9px] sm:left-[11px] top-3 bottom-6 w-[2px] bg-[#1B4D3E]/20 dark:bg-[#34D399]/30" />

              {experiences.map((exp) => (
                <div key={exp.company} className="relative group">
                  {/* Timeline Dot */}
                  <span className="absolute -left-6 sm:-left-7 top-1.5 w-3.5 h-3.5 rounded-full bg-[#1B4D3E] dark:bg-[#22C55E] border-2 border-white dark:border-[#11261F] ring-2 ring-[#1B4D3E]/20 dark:ring-[#34D399]/30" />

                  {/* Role Header */}
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 mb-2.5">
                    <div>
                      <h3 className="text-base font-bold text-[#111827] dark:text-[#F0FDF4] leading-snug">
                        {exp.title}
                      </h3>
                      <p className="text-sm font-semibold text-[#1B4D3E] dark:text-[#34D399] mt-0.5">
                        {exp.company}
                      </p>
                    </div>
                    <div className="text-left sm:text-right">
                      <span className="text-xs font-medium text-[#5A6360] dark:text-[#94A79F] block">
                        {exp.period}
                      </span>
                      <span className="text-[11px] text-[#5A6360] dark:text-[#94A79F] block">
                        {exp.location}
                      </span>
                    </div>
                  </div>

                  {/* 2-3 Role Bullets */}
                  <ul className="flex flex-col gap-2 mt-2">
                    {exp.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-2.5 text-xs sm:text-[13px] text-[#374151] dark:text-[#D1D5DB] leading-relaxed"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-[#1B4D3E] dark:bg-[#34D399] mt-2 shrink-0" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Performance metrics source footnote */}
            <div className="mt-6 pt-3.5 border-t border-[#E5E7EB] dark:border-[#1F3F34] flex items-center justify-between">
              <p className="text-[11px] text-[#5A6360] dark:text-[#94A79F] italic">
                * Performance speedups verified through Lighthouse audits, bundle analyzer telemetry, and APM metrics.
              </p>
            </div>
          </div>

          {/* Right: Compact Education Card (4 cols) */}
          <div className="lg:col-span-4 rounded-2xl bg-[#E8F2EE] dark:bg-[#122A22] border border-[#D5E5DE] dark:border-[#1F3F34] p-6 flex flex-col justify-between shadow-2xs transition-colors">
            <div>
              {/* Card Header with Academic Icon */}
              <div className="flex items-center gap-2.5 mb-4">
                <div className="w-8 h-8 rounded-lg bg-[#1B4D3E]/10 dark:bg-[#34D399]/20 text-[#1B4D3E] dark:text-[#34D399] flex items-center justify-center">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 14l9-5-9-5-9 5 9 5z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
                  </svg>
                </div>
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#1B4D3E] dark:text-[#34D399] block">
                    Education &amp; Qualifications
                  </span>
                  <span className="text-xs text-[#5A6360] dark:text-[#94A79F]">Tribhuvan University</span>
                </div>
              </div>

              {/* Degree & University Details */}
              <div className="bg-white/80 dark:bg-[#0E221B]/90 rounded-xl p-3.5 border border-[#D5E5DE]/70 dark:border-[#1F3F34] mb-3">
                <h4 className="font-bold text-sm text-[#111827] dark:text-[#F0FDF4] leading-snug">
                  Bachelor in Computer Application (BCA)
                </h4>
                <p className="text-xs font-semibold text-[#1B4D3E] dark:text-[#34D399] mt-0.5">
                  Graduated with First Division
                </p>
                <p className="text-xs text-[#5A6360] dark:text-[#94A79F] mt-0.5">
                  2018 – 2022 · 4 Years Full-Time Program
                </p>
              </div>

              {/* Final-Year Project */}
              <div className="bg-white/80 dark:bg-[#0E221B]/90 rounded-xl p-3.5 border border-[#D5E5DE]/70 dark:border-[#1F3F34] mb-3">
                <div className="flex items-center gap-1.5 text-xs font-bold text-[#111827] dark:text-[#F0FDF4] mb-1">
                  <svg className="w-3.5 h-3.5 text-[#1B4D3E] dark:text-[#34D399]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  Final-Year Capstone Project
                </div>
                <p className="text-xs text-[#5A6360] dark:text-[#94A79F] leading-relaxed">
                  Engineered an end-to-end web system with role-based auth, relational schema design, and RESTful API endpoints.
                </p>
              </div>

              {/* Practical Training & Focus */}
              <div className="bg-white/80 dark:bg-[#0E221B]/90 rounded-xl p-3.5 border border-[#D5E5DE]/70 dark:border-[#1F3F34]">
                <div className="flex items-center gap-1.5 text-xs font-bold text-[#111827] dark:text-[#F0FDF4] mb-1">
                  <svg className="w-3.5 h-3.5 text-[#1B4D3E] dark:text-[#34D399]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                  Applied Engineering Focus
                </div>
                <p className="text-xs text-[#5A6360] dark:text-[#94A79F] leading-relaxed">
                  Specialized in web application security, database indexing, and modern JavaScript framework architectures.
                </p>
              </div>
            </div>

            {/* Coursework 2x2 Grid at Bottom (perfect balance, no lone wrapping tag) */}
            <div className="mt-4 pt-3.5 border-t border-[#D5E5DE]/80 dark:border-[#1F3F34]">
              <span className="text-[11px] font-semibold text-[#111827] dark:text-[#F0FDF4] block mb-2">
                Core Coursework
              </span>
              <div className="grid grid-cols-2 gap-2">
                {[
                  "Software Engineering",
                  "Database Systems (DBMS)",
                  "Data Structures & Alg.",
                  "Web Architectures",
                ].map((tag) => (
                  <span
                    key={tag}
                    className="text-[11px] font-medium text-center py-1.5 px-2 rounded-lg bg-white dark:bg-[#0E221B] border border-[#D5E5DE] dark:border-[#1F3F34] text-[#374151] dark:text-[#D1D5DB] truncate"
                    title={tag}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
