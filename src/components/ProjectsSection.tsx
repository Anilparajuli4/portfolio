"use client";
import Image from "next/image";

interface Project {
  id: string;
  title: string;
  desc: string;
  image: string;
  liveBadge?: boolean;
  metric1: { icon: string; value: string; label: string };
  metric2: { icon: string; value: string; label: string };
  demoUrl: string;
  githubUrl?: string;
}

const projects: Project[] = [
  {
    id: "crashguys",
    title: "The Crash Guys – Claim Tracker",
    desc: "End-to-end accident claim web application arranging vehicle repair, replacement car hire, and real-time status tracking.",
    image: "/project_crashguys.png",
    liveBadge: true,
    metric1: { icon: "users", value: "3k+", label: "Claims Processed" },
    metric2: { icon: "zap", value: "99.9%", label: "Platform Uptime" },
    demoUrl: "https://thecrashguys.com.au/",
  },
  {
    id: "bibek-pangeni",
    title: "Bibek Pangeni – Portfolio & Showcase",
    desc: "Modern interactive portfolio website engineered with smooth animations, custom branding, and responsive layout.",
    image: "/project_bibek.png",
    liveBadge: true,
    metric1: { icon: "bar-chart", value: "98%", label: "Performance Score" },
    metric2: { icon: "star", value: "5.0/5", label: "Client Rating" },
    demoUrl: "https://www.bibekpangeni.com.np/",
  },
  {
    id: "bsquare-eatery",
    title: "BSquare Eatery – Restaurant Platform",
    desc: "Modern eatery web platform featuring online ordering, table reservations, and real-time menu management.",
    image: "/project_bsquare.png",
    liveBadge: true,
    metric1: { icon: "shopping-cart", value: "5k+", label: "Online Orders" },
    metric2: { icon: "star", value: "4.9/5", label: "Customer Rating" },
    demoUrl: "https://bsquareeatery.com.au/",
  },
];

export default function ProjectsSection() {
  return (
    <section id="projects" className="section pt-4 pb-14">
      <div className="container">
        {/* Header with Title and "View all projects" */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <div className="section-kicker">
              <span className="w-4 h-0.5 bg-[#1B4D3E]" />
              Featured Projects
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#111827] mt-1.5">
              Selected Engineering Projects
            </h2>
            <p className="text-[#6B7280] text-sm mt-1">
              Real-world solutions that showcase my skills and problem-solving ability.
            </p>
          </div>

          <a
            href="https://github.com/Anilparajuli4"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-[#1B4D3E] hover:underline shrink-0"
          >
            View all projects
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </a>
        </div>

        {/* 3 Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {projects.map((p) => (
            <div
              key={p.id}
              className="card-white overflow-hidden flex flex-col justify-between"
            >
              <div>
                {/* Image Preview with optional "Live Product" Badge */}
                <div className="relative aspect-[16/10] w-full bg-[#E5E7EB] overflow-hidden">
                  <Image
                    src={p.image}
                    alt={p.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />

                  {p.liveBadge && (
                    <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-[#16A34A] text-white text-[11px] font-semibold tracking-wide shadow-xs">
                      Live Product
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="p-5">
                  <h3 className="font-bold text-[15px] text-[#111827] leading-snug">
                    {p.title}
                  </h3>
                  <p className="text-xs text-[#6B7280] leading-relaxed mt-1.5">
                    {p.desc}
                  </p>

                  {/* Metrics Row */}
                  <div className="grid grid-cols-2 gap-2 pt-4 mt-4 border-t border-[#E5E7EB]">
                    {/* Metric 1 */}
                    <div className="flex items-center gap-2">
                      <div className="text-[#1B4D3E]">
                        {p.metric1.icon === "users" && (
                          <svg className="w-4 h-4 text-[#1B4D3E]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                          </svg>
                        )}
                        {p.metric1.icon === "bar-chart" && (
                          <svg className="w-4 h-4 text-[#16A34A]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                          </svg>
                        )}
                        {p.metric1.icon === "shopping-cart" && (
                          <svg className="w-4 h-4 text-[#1B4D3E]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                          </svg>
                        )}
                      </div>
                      <div>
                        <p className="text-xs font-bold text-[#111827] leading-none">{p.metric1.value}</p>
                        <p className="text-[10px] text-[#6B7280] leading-tight mt-0.5">{p.metric1.label}</p>
                      </div>
                    </div>

                    {/* Metric 2 */}
                    <div className="flex items-center gap-2">
                      <div className="text-[#16A34A]">
                        {p.metric2.icon === "zap" && (
                          <svg className="w-4 h-4 text-[#16A34A]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
                          </svg>
                        )}
                        {p.metric2.icon === "star" && (
                          <svg className="w-4 h-4 text-[#EAB308]" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                          </svg>
                        )}
                      </div>
                      <div>
                        <p className="text-xs font-bold text-[#111827] leading-none">{p.metric2.value}</p>
                        <p className="text-[10px] text-[#6B7280] leading-tight mt-0.5">{p.metric2.label}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Buttons Footer */}
              <div className="px-5 pb-5 pt-2">
                <a
                  href={p.demoUrl}
                  target={p.demoUrl !== "#" ? "_blank" : undefined}
                  rel={p.demoUrl !== "#" ? "noreferrer" : undefined}
                  className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full bg-[#1B4D3E] text-white text-xs font-semibold hover:bg-[#143A2F] transition-colors"
                >
                  Live Demo
                  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
