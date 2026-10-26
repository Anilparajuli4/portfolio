"use client";

export default function SkillsSection() {
  return (
    <section id="skills" className="section pt-4 pb-14">
      <div className="container">
        {/* Section Header */}
        <div className="mb-8">
          <div className="section-kicker">
            <span className="w-4 h-0.5 bg-[#1B4D3E]" />
            Technical Skills
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#111827] mt-1.5">
            Tools and Technologies I Work With
          </h2>
          <p className="text-[#6B7280] text-sm mt-1">
            A well-rounded stack to build, deploy and scale modern applications.
          </p>
        </div>

        {/* 4 Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">

          {/* 1. Frontend */}
          <div className="card-white p-5 flex flex-col justify-between">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-6 h-6 flex items-center justify-center text-[#2563EB]">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="font-bold text-sm text-[#111827]">Frontend</h3>
            </div>

            <div className="grid grid-cols-4 gap-2 text-center">
              {/* React */}
              <div className="flex flex-col items-center gap-1.5">
                <div className="w-9 h-9 flex items-center justify-center">
                  <svg className="w-8 h-8 text-[#00D8FF]" viewBox="-11.5 -10.232 23 20.463" fill="currentColor">
                    <circle cx="0" cy="0" r="2.05" fill="#00D8FF" />
                    <g stroke="#00D8FF" strokeWidth="1" fill="none">
                      <ellipse rx="11" ry="4.2" />
                      <ellipse rx="11" ry="4.2" transform="rotate(60)" />
                      <ellipse rx="11" ry="4.2" transform="rotate(120)" />
                    </g>
                  </svg>
                </div>
                <span className="text-[11px] text-[#4B5563] font-medium">React</span>
              </div>

              {/* Next.js */}
              <div className="flex flex-col items-center gap-1.5">
                <div className="w-9 h-9 rounded-full bg-black flex items-center justify-center text-white font-bold text-sm">
                  N
                </div>
                <span className="text-[11px] text-[#4B5563] font-medium">Next.js</span>
              </div>

              {/* TypeScript */}
              <div className="flex flex-col items-center gap-1.5">
                <div className="w-9 h-9 rounded-md bg-[#3178C6] flex items-center justify-center text-white font-bold text-xs tracking-tight">
                  TS
                </div>
                <span className="text-[11px] text-[#4B5563] font-medium">TypeScript</span>
              </div>

              {/* Tailwind CSS */}
              <div className="flex flex-col items-center gap-1.5">
                <div className="w-9 h-9 flex items-center justify-center text-[#38BDF8]">
                  <svg className="w-7 h-7" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12.001 4.8c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624C13.666 10.618 15.027 12 18.001 12c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C16.337 6.182 14.976 4.8 12.001 4.8zm-6 7.2c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624C7.666 17.818 9.027 19.2 12.001 19.2c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C10.337 13.382 8.976 12 6.001 12z" />
                  </svg>
                </div>
                <span className="text-[11px] text-[#4B5563] font-medium">Tailwind CSS</span>
              </div>
            </div>
          </div>

          {/* 2. Backend */}
          <div className="card-white p-5 flex flex-col justify-between">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-6 h-6 flex items-center justify-center text-[#16A34A]">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                </svg>
              </div>
              <h3 className="font-bold text-sm text-[#111827]">Backend</h3>
            </div>

            <div className="grid grid-cols-4 gap-2 text-center">
              {/* Node.js */}
              <div className="flex flex-col items-center gap-1.5">
                <div className="w-9 h-9 rounded-md bg-[#5FA04E] flex items-center justify-center text-white font-bold text-xs">
                  Node
                </div>
                <span className="text-[11px] text-[#4B5563] font-medium">Node.js</span>
              </div>

              {/* Python */}
              <div className="flex flex-col items-center gap-1.5">
                <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-[#3776AB] to-[#FFD43B] flex items-center justify-center text-white font-extrabold text-xs">
                  Py
                </div>
                <span className="text-[11px] text-[#4B5563] font-medium">Python</span>
              </div>

              {/* Django / NestJS */}
              <div className="flex flex-col items-center gap-1.5">
                <div className="w-9 h-9 rounded-md bg-[#092E20] flex items-center justify-center text-white font-bold text-xs">
                  dj
                </div>
                <span className="text-[11px] text-[#4B5563] font-medium">Django</span>
              </div>

              {/* Express */}
              <div className="flex flex-col items-center gap-1.5">
                <div className="w-9 h-9 rounded-md bg-neutral-800 flex items-center justify-center text-white font-bold text-xs">
                  ex
                </div>
                <span className="text-[11px] text-[#4B5563] font-medium">Express</span>
              </div>
            </div>
          </div>

          {/* 3. Database */}
          <div className="card-white p-5 flex flex-col justify-between">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-6 h-6 flex items-center justify-center text-[#0284C7]">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4" />
                </svg>
              </div>
              <h3 className="font-bold text-sm text-[#111827]">Database</h3>
            </div>

            <div className="grid grid-cols-3 gap-2 text-center">
              {/* PostgreSQL */}
              <div className="flex flex-col items-center gap-1.5">
                <div className="w-9 h-9 rounded-md bg-[#336791] flex items-center justify-center text-white font-bold text-xs">
                  PG
                </div>
                <span className="text-[11px] text-[#4B5563] font-medium">PostgreSQL</span>
              </div>

              {/* MongoDB */}
              <div className="flex flex-col items-center gap-1.5">
                <div className="w-9 h-9 rounded-md bg-[#47A248] flex items-center justify-center text-white font-bold text-xs">
                  Mongo
                </div>
                <span className="text-[11px] text-[#4B5563] font-medium">MongoDB</span>
              </div>

              {/* MySQL */}
              <div className="flex flex-col items-center gap-1.5">
                <div className="w-9 h-9 rounded-md bg-[#00758F] flex items-center justify-center text-white font-bold text-xs">
                  MySQL
                </div>
                <span className="text-[11px] text-[#4B5563] font-medium">MySQL</span>
              </div>
            </div>
          </div>

          {/* 4. DevOps & Others */}
          <div className="card-white p-5 flex flex-col justify-between">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-6 h-6 flex items-center justify-center text-[#4B5563]">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 00-9.78 2.096A4.001 4.001 0 003 15z" />
                </svg>
              </div>
              <h3 className="font-bold text-sm text-[#111827]">DevOps &amp; Others</h3>
            </div>

            <div className="grid grid-cols-4 gap-2 text-center">
              {/* Docker */}
              <div className="flex flex-col items-center gap-1.5">
                <div className="w-9 h-9 rounded-md bg-[#2496ED] flex items-center justify-center text-white font-bold text-xs">
                  Docker
                </div>
                <span className="text-[11px] text-[#4B5563] font-medium">Docker</span>
              </div>

              {/* Git */}
              <div className="flex flex-col items-center gap-1.5">
                <div className="w-9 h-9 rounded-md bg-[#F05032] flex items-center justify-center text-white font-bold text-xs">
                  Git
                </div>
                <span className="text-[11px] text-[#4B5563] font-medium">Git</span>
              </div>

              {/* Vercel */}
              <div className="flex flex-col items-center gap-1.5">
                <div className="w-9 h-9 rounded-md bg-black flex items-center justify-center text-white font-bold text-xs">
                  ▲
                </div>
                <span className="text-[11px] text-[#4B5563] font-medium">Vercel</span>
              </div>

              {/* Linux */}
              <div className="flex flex-col items-center gap-1.5">
                <div className="w-9 h-9 rounded-md bg-[#FCC624] flex items-center justify-center text-neutral-900 font-bold text-xs">
                  Linux
                </div>
                <span className="text-[11px] text-[#4B5563] font-medium">Linux</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
