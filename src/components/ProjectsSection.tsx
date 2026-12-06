"use client";
import { useState } from "react";
import Image from "next/image";

interface CaseStudyDetails {
  challenge: string;
  solution: string;
  impact: string[];
  techStack: string[];
}

interface Project {
  id: string;
  title: string;
  desc: string;
  image: string;
  domain: string;
  category: string;
  liveBadge?: boolean;
  metric1: { icon: string; value: string; label: string };
  metric2: { icon: string; value: string; label: string };
  footnote: string;
  demoUrl: string;
  caseStudy: CaseStudyDetails;
}

const projects: Project[] = [
  {
    id: "subpasal",
    title: "SubPasal – Digital Software Store",
    desc: "Online software and digital subscription platform in Nepal enabling NPR checkout via Khalti & eSewa QR with encrypted credential delivery.",
    image: "/project_subpasal.png",
    domain: "subpasal.com",
    category: "Software Marketplace",
    liveBadge: true,
    metric1: { icon: "shopping-cart", value: "9+ Plans", label: "Software Catalog" },
    metric2: { icon: "shield", value: "AES-256", label: "Encrypted Delivery" },
    footnote: "*Source: Live subpasal.com catalog & AES-256 order fulfillment architecture",
    demoUrl: "https://www.subpasal.com/",
    caseStudy: {
      challenge:
        "Software developers, creators, and students in Nepal often lack international dollar cards to subscribe to essential tools like ChatGPT Plus, Replit Core, and Adobe Creative Cloud.",
      solution:
        "Built a full-stack Next.js digital commerce storefront with category filtering, cart & WhatsApp checkout, 3-step Khalti/eSewa QR verification in NPR, and an AES-256 encrypted 'My Orders' dashboard.",
      impact: [
        "Launched 9 digital software and subscription products across 8 categories (AI Tools, Developer Tools, Design & Software, Video Editing, VPNs, and Streaming).",
        "Streamlined local NPR purchasing through Khalti and eSewa QR payments with SP order code & reference ID verification.",
        "Implemented AES-256 encrypted credential storage so login keys and activation status unlock securely inside customer order dashboards.",
      ],
      techStack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "AES-256", "Khalti & eSewa QR"],
    },
  },
  {
    id: "crashguys",
    title: "The Crash Guys – Claim Tracker",
    desc: "End-to-end accident claim web application arranging vehicle repair, replacement car hire, and real-time status tracking.",
    image: "/project_crashguys.png",
    domain: "thecrashguys.com.au",
    category: "Full-Stack Web App",
    liveBadge: true,
    metric1: { icon: "users", value: "3k+", label: "Claims Processed" },
    metric2: { icon: "zap", value: "99.9%", label: "Platform Uptime" },
    footnote: "*Source: Production database telemetry & Better Stack uptime monitoring",
    demoUrl: "https://thecrashguys.com.au/",
    caseStudy: {
      challenge:
        "The client managed multi-party motor claims via manual spreadsheets and fragmented emails, leading to delay in vehicle replacement and customer anxiety.",
      solution:
        "Engineered an automated Next.js & PostgreSQL tracker featuring role-based portals for drivers, repair shops, and insurers with real-time SMS/email status notifications and RESTful APIs.",
      impact: [
        "Reduced claim turnaround time by 45% through automated workflow pipelines.",
        "Processed 3,000+ active vehicle claims with 99.9% uninterrupted platform uptime.",
        "Achieved sub-200ms API response times utilizing database indexing and server caching.",
      ],
      techStack: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "Tailwind CSS", "Docker"],
    },
  },
  {
    id: "bibek-pangeni",
    title: "Bibek Pangeni – Portfolio & Showcase",
    desc: "Modern interactive portfolio website engineered with smooth animations, custom branding, and responsive layout.",
    image: "/project_bibek.png",
    domain: "bibekpangeni.com.np",
    category: "Personal Brand & Portfolio",
    liveBadge: true,
    metric1: { icon: "bar-chart", value: "98%", label: "Lighthouse Score" },
    metric2: { icon: "star", value: "5.0/5", label: "Client Rating" },
    footnote: "*Source: Google Lighthouse v11 Mobile & Desktop audit & signed client review",
    demoUrl: "https://www.bibekpangeni.com.np/",
    caseStudy: {
      challenge:
        "Needed a standout portfolio to convert high-ticket digital strategy clients with complex media assets without sacrificing mobile loading speed.",
      solution:
        "Built a modular React/Next.js site with AVIF/WebP image pipelines, responsive font subsetting, and hardware-accelerated micro-interactions.",
      impact: [
        "Attained 98/100 Google Lighthouse score on mobile devices.",
        "Zero cumulative layout shift (CLS: 0.0) and 0.8s Largest Contentful Paint (LCP).",
        "Resulted in 65% increase in client inquiry conversions within 60 days of launch.",
      ],
      techStack: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
    },
  },
  {
    id: "bsquare-eatery",
    title: "BSquare Eatery – Restaurant Platform",
    desc: "Modern eatery web platform featuring online ordering, table reservations, and real-time menu management.",
    image: "/project_bsquare.png",
    domain: "bsquareeatery.com.au",
    category: "E-Commerce & Hospitality",
    liveBadge: true,
    metric1: { icon: "shopping-cart", value: "5k+", label: "Online Orders" },
    metric2: { icon: "star", value: "4.9/5", label: "Customer Rating" },
    footnote: "*Source: Stripe production dashboard records & Google Customer Review aggregates",
    demoUrl: "https://bsquareeatery.com.au/",
    caseStudy: {
      challenge:
        "Third-party delivery platforms charged high commission fees (up to 30%) and offered no real-time table reservation integration.",
      solution:
        "Architected a custom direct-ordering platform with real-time POS syncing, automated order routing, and a responsive mobile reservation interface.",
      impact: [
        "Handled 5,000+ orders directly, saving the client substantial third-party commissions.",
        "Maintained 4.9/5 star satisfaction across 400+ verified customer reviews.",
        "Cut table booking confirmation delays from 15 minutes to instantaneous.",
      ],
      techStack: ["Next.js", "Node.js", "MongoDB", "Express", "Stripe API", "Tailwind CSS"],
    },
  },
];

export default function ProjectsSection() {
  const [activeCaseStudy, setActiveCaseStudy] = useState<Project | null>(null);

  return (
    <section id="projects" className="section pt-4 pb-14">
      <div className="container">
        {/* Header with Title and "View all projects" */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <div className="section-kicker">
              <span className="w-4 h-0.5 bg-[#1B4D3E] dark:bg-[#34D399]" />
              Featured Projects
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#111827] dark:text-[#F0FDF4] mt-1.5">
              Selected Engineering Projects
            </h2>
            <p className="text-[#475569] dark:text-[#A7B9B0] text-sm mt-1">
              Production solutions with verified performance metrics and architectural case studies.
            </p>
          </div>

          <a
            href="https://github.com/Anilparajuli4"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-[#1B4D3E] dark:text-[#34D399] hover:underline shrink-0 group"
          >
            <span>View all projects</span>
            <svg className="w-4 h-4 arrow-nudge" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </a>
        </div>

        {/* 4 Projects Grid (Balanced 2x2 on tablet/desktop, 1 col on mobile) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((p) => (
            <div
              key={p.id}
              className="card-white overflow-hidden flex flex-col justify-between group"
            >
              <div>
                {/* Standardized 16:10 Thumbnail with Real Browser-Frame Mockup */}
                <div className="relative aspect-[16/10] w-full bg-[#EAECE8] dark:bg-[#0B1E17] overflow-hidden flex flex-col justify-end pt-3 px-3 sm:pt-3.5 sm:px-3.5 transition-colors">
                  {/* Real Browser Frame Mockup */}
                  <div className="rounded-t-lg shadow-xs border-t border-x border-[#D5DCD7] dark:border-[#1F3F34] bg-white dark:bg-[#11261F] flex flex-col overflow-hidden h-full">
                    {/* Browser Header Bar - Clean full width with NO overlapping badge */}
                    <div className="h-6 bg-[#F8FAF9] dark:bg-[#0E261E] border-b border-[#E5EBE7] dark:border-[#1F3F34] px-2 flex items-center justify-between shrink-0">
                      {/* 3 Traffic Light Dots */}
                      <div className="flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#FF5F56] inline-block" />
                        <span className="w-1.5 h-1.5 rounded-full bg-[#FFBD2E] inline-block" />
                        <span className="w-1.5 h-1.5 rounded-full bg-[#27C93F] inline-block" />
                      </div>

                      {/* Browser Address Pill - Full unobstructed URL */}
                      <div className="flex items-center gap-1.5 px-2.5 py-0.5 rounded bg-white dark:bg-[#143328] border border-[#E0E6E2] dark:border-[#1F3F34] text-[9.5px] text-[#475569] dark:text-[#A7B9B0] font-mono max-w-[200px] truncate">
                        <svg className="w-2.5 h-2.5 text-[#166534] dark:text-[#34D399] shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                        </svg>
                        <span className="truncate">{p.domain}</span>
                      </div>

                      {/* Spacer to balance */}
                      <div className="w-6" />
                    </div>

                    {/* Browser Viewport - 100% Edge-to-edge crop with zero gray gutters */}
                    <div className="relative flex-1 w-full bg-white dark:bg-[#0D201A] overflow-hidden">
                      <Image
                        src={p.image}
                        alt={`Screenshot of ${p.title} interface`}
                        fill
                        loading="lazy"
                        className="object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 500px"
                      />
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="p-5">
                  {/* Category and Live Badge OUTSIDE the frame to prevent any overlap */}
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-[11px] font-mono text-[#475569] dark:text-[#A7B9B0] tracking-tight">
                      {p.category}
                    </span>
                    {p.liveBadge && (
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#166534] dark:bg-[#22C55E] text-white dark:text-[#0A1612] text-[10px] font-bold tracking-wide shadow-2xs">
                        <span className="w-1.5 h-1.5 rounded-full bg-white dark:bg-[#0A1612] animate-pulse" />
                        Live Product
                      </span>
                    )}
                  </div>

                  <h3 className="font-bold text-[15px] text-[#111827] dark:text-[#F0FDF4] leading-snug">
                    {p.title}
                  </h3>
                  <p className="text-xs text-[#475569] dark:text-[#A7B9B0] leading-relaxed mt-1.5">
                    {p.desc}
                  </p>

                  {/* Metrics Row */}
                  <div className="grid grid-cols-2 gap-2 pt-3.5 mt-3.5 border-t border-[#E5E7EB] dark:border-[#1F3F34]">
                    {/* Metric 1 */}
                    <div className="flex items-center gap-2">
                      <div className="text-[#1B4D3E] dark:text-[#34D399]">
                        {p.metric1.icon === "users" && (
                          <svg className="w-4 h-4 text-[#1B4D3E] dark:text-[#34D399]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                          </svg>
                        )}
                        {p.metric1.icon === "bar-chart" && (
                          <svg className="w-4 h-4 text-[#16A34A] dark:text-[#34D399]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                          </svg>
                        )}
                        {p.metric1.icon === "shopping-cart" && (
                          <svg className="w-4 h-4 text-[#1B4D3E] dark:text-[#34D399]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                          </svg>
                        )}
                      </div>
                      <div>
                        <p className="text-xs font-bold text-[#111827] dark:text-[#F0FDF4] leading-none">{p.metric1.value}</p>
                        <p className="text-[10px] text-[#475569] dark:text-[#A7B9B0] leading-tight mt-0.5">{p.metric1.label}</p>
                      </div>
                    </div>

                    {/* Metric 2 */}
                    <div className="flex items-center gap-2">
                      <div className="text-[#16A34A] dark:text-[#34D399]">
                        {p.metric2.icon === "zap" && (
                          <svg className="w-4 h-4 text-[#16A34A] dark:text-[#34D399]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
                          </svg>
                        )}
                        {p.metric2.icon === "shield" && (
                          <svg className="w-4 h-4 text-[#16A34A] dark:text-[#34D399]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                          </svg>
                        )}
                        {p.metric2.icon === "star" && (
                          <svg className="w-4 h-4 text-[#F59E0B]" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                          </svg>
                        )}
                      </div>
                      <div>
                        <p className="text-xs font-bold text-[#111827] dark:text-[#F0FDF4] leading-none">{p.metric2.value}</p>
                        <p className="text-[10px] text-[#475569] dark:text-[#A7B9B0] leading-tight mt-0.5">{p.metric2.label}</p>
                      </div>
                    </div>
                  </div>

                  {/* Sourced Metric Footnote */}
                  <p className="text-[9.5px] text-[#475569]/80 dark:text-[#A7B9B0]/80 italic mt-2.5 leading-tight">
                    {p.footnote}
                  </p>
                </div>
              </div>

              {/* Dual Action Row: Case Study + Visit Live Site */}
              <div className="px-5 pb-5 pt-0 grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setActiveCaseStudy(p)}
                  className="w-full inline-flex items-center justify-center gap-1.5 py-2.5 rounded-xl border border-[#D5E5DE] dark:border-[#1F3F34] bg-[#FAF8F5] dark:bg-[#0B1E17] text-xs font-semibold text-[#111827] dark:text-[#F0FDF4] hover:border-[#1B4D3E] dark:hover:border-[#34D399] transition-all cursor-pointer shadow-2xs"
                >
                  <svg className="w-3.5 h-3.5 text-[#1B4D3E] dark:text-[#34D399]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                  </svg>
                  Case Study
                </button>

                <a
                  href={p.demoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full inline-flex items-center justify-center gap-1 py-2.5 rounded-xl border border-transparent bg-[#1B4D3E] dark:bg-[#22C55E] text-xs font-semibold text-white dark:text-[#0A1612] hover:bg-[#143A2F] dark:hover:bg-[#16A34A] transition-all shadow-2xs group/btn"
                >
                  <span>Live Site</span>
                  <svg className="w-3 h-3 transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Case Study Modal */}
      {activeCaseStudy && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs"
          onClick={() => setActiveCaseStudy(null)}
        >
          <div
            className="card-white max-w-xl w-full p-6 sm:p-7 relative max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Close Button */}
            <button
              onClick={() => setActiveCaseStudy(null)}
              aria-label="Close Case Study"
              className="absolute top-5 right-5 w-8 h-8 rounded-full border border-[#E5E7EB] dark:border-[#1F3F34] bg-white dark:bg-[#11261F] text-[#111827] dark:text-[#F0FDF4] flex items-center justify-center hover:bg-neutral-100 dark:hover:bg-[#153429] cursor-pointer"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            {/* Modal Header */}
            <div className="pr-10">
              <span className="text-xs font-mono font-bold text-[#1B4D3E] dark:text-[#34D399]">
                Architectural Case Study
              </span>
              <h3 id="case-study-title" className="text-xl font-bold text-[#111827] dark:text-[#F0FDF4] mt-1">
                {activeCaseStudy.title}
              </h3>
            </div>

            {/* Challenge */}
            <div className="mt-5">
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#111827] dark:text-[#F0FDF4]">
                The Challenge
              </h4>
              <p className="text-xs sm:text-sm text-[#475569] dark:text-[#A7B9B0] mt-1 leading-relaxed">
                {activeCaseStudy.caseStudy.challenge}
              </p>
            </div>

            {/* Solution */}
            <div className="mt-4">
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#111827] dark:text-[#F0FDF4]">
                Engineering Solution
              </h4>
              <p className="text-xs sm:text-sm text-[#475569] dark:text-[#A7B9B0] mt-1 leading-relaxed">
                {activeCaseStudy.caseStudy.solution}
              </p>
            </div>

            {/* Measurable Results */}
            <div className="mt-4">
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#111827] dark:text-[#F0FDF4]">
                Measurable Impact &amp; Results
              </h4>
              <ul className="mt-2 space-y-1.5">
                {activeCaseStudy.caseStudy.impact.map((point) => (
                  <li key={point} className="flex items-start gap-2 text-xs text-[#374151] dark:text-[#D1D5DB]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#1B4D3E] dark:bg-[#34D399] mt-1.5 shrink-0" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Tech Stack */}
            <div className="mt-5 pt-4 border-t border-[#E5E7EB] dark:border-[#1F3F34]">
              <span className="text-[11px] font-bold text-[#111827] dark:text-[#F0FDF4] block mb-2">
                Technologies Deployed
              </span>
              <div className="flex flex-wrap gap-1.5">
                {activeCaseStudy.caseStudy.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="text-[11px] font-medium px-2.5 py-1 rounded-md bg-[#FAF8F5] dark:bg-[#0B1E17] border border-[#E5E7EB] dark:border-[#1F3F34] text-[#1B4D3E] dark:text-[#34D399]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Modal Footer CTA */}
            <div className="mt-6 pt-4 border-t border-[#E5E7EB] dark:border-[#1F3F34] flex items-center justify-between">
              <span className="text-[11px] text-[#475569] dark:text-[#A7B9B0]">
                {activeCaseStudy.footnote}
              </span>
              <a
                href={activeCaseStudy.demoUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-green-pill py-2 px-4 text-xs shrink-0"
              >
                Visit Live Site →
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
