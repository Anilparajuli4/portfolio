"use client";

const bulletPoints = [
  "Building and maintaining high-performance web applications and digital platforms at AndMine for the last 2 years.",
  "Engineered end-to-end production web apps including The Crash Guys Claim Tracker and BSquare Eatery.",
  "Improved application speed and responsiveness by 40% through optimized queries and modern Next.js architecture.",
  "Collaborated closely with cross-functional teams, UI/UX designers, and stakeholders to deliver clean solutions.",
  "Implemented robust state management, API integrations, and scalable frontend architectures.",
];

export default function ExperienceSection() {
  return (
    <section id="experience" className="section pt-4 pb-14">
      <div className="container">
        {/* Section Header */}
        <div className="mb-8">
          <div className="section-kicker">
            <span className="w-4 h-0.5 bg-[#1B4D3E]" />
            Experience
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#111827] mt-1.5">
            Professional Experience
          </h2>
          <p className="text-[#6B665E] text-sm mt-1">
            A brief timeline of my work and contributions.
          </p>
        </div>

        {/* 2-Column Split: Timeline Card (8 cols) & Education Card (4 cols) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">

          {/* Left Card: Experience Timeline & Bullets (8 cols) */}
          <div className="lg:col-span-8 card-white p-6 sm:p-7 flex flex-col md:flex-row gap-6 md:gap-10">
            {/* Timeline Left Column */}
            <div className="relative pl-6 flex flex-col justify-between py-1 min-w-[210px] shrink-0">
              {/* Connecting Green Vertical Line */}
              <div className="absolute left-[7px] top-3 bottom-4 w-[2px] bg-[#22C55E]/40" />

              {/* Job 1 */}
              <div className="relative mb-8">
                {/* Green Dot */}
                <span className="absolute -left-6 top-1 w-3.5 h-3.5 rounded-full bg-[#1B4D3E] border-2 border-white ring-2 ring-[#1B4D3E]/20" />
                <h3 className="font-bold text-sm text-[#111827]">AndMine</h3>
                <p className="text-xs text-[#4B5563] mt-0.5 font-medium">Full-Stack Web App Developer</p>
                <p className="text-[11px] text-[#6B7280] mt-0.5">2024 – Present · 2 Years</p>
              </div>

              {/* Job 2 */}
              <div className="relative">
                {/* Green Dot */}
                <span className="absolute -left-6 top-1 w-3.5 h-3.5 rounded-full bg-[#1B4D3E] border-2 border-white ring-2 ring-[#1B4D3E]/20" />
                <h3 className="font-bold text-sm text-[#111827]">Pixxi Craft Studio</h3>
                <p className="text-xs text-[#4B5563] mt-0.5 font-medium">Frontend Developer</p>
                <p className="text-[11px] text-[#6B7280] mt-0.5">Feb 2022 – Apr 2023 · Butwal, Nepal</p>
              </div>
            </div>

            {/* Bullets Right Column */}
            <div className="flex-1 border-t md:border-t-0 md:border-l border-[#E5E7EB] pt-4 md:pt-0 md:pl-8 flex flex-col justify-center">
              <ul className="flex flex-col gap-2.5">
                {bulletPoints.map((point) => (
                  <li key={point} className="flex items-start gap-2.5 text-xs sm:text-[13px] text-[#374151] leading-relaxed">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#1B4D3E] mt-1.5 shrink-0" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right Card: Education Card (4 cols) */}
          <div className="lg:col-span-4 rounded-2xl bg-[#E8F2EE] border border-[#D5E5DE] p-6 sm:p-7 flex flex-col items-center justify-center text-center shadow-2xs">
            {/* Graduation Cap SVG */}
            <div className="w-16 h-16 rounded-full flex items-center justify-center text-[#1B4D3E]">
              <svg className="w-14 h-14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 14l9-5-9-5-9 5 9 5z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
              </svg>
            </div>

            <h3 className="text-base font-bold text-[#111827] mt-3">
              Education
            </h3>
            <p className="font-semibold text-sm text-[#111827] mt-1">
              Bachelor in Computer Application
            </p>
            <p className="text-xs text-[#4B5563] mt-0.5">
              Tribhuvan University
            </p>
            <p className="text-xs text-[#6B7280] mt-0.5">
              (2018 – 2022)
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}
