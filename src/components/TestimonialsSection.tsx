"use client";
import { useEffect, useRef, useState } from "react";

const testimonials = [
  {
    id: 1,
    name: "Sarah Chen",
    role: "CTO at TechNova Solutions",
    initials: "SC",
    text: "Anil consistently delivers beyond expectations. His deep knowledge of React and NestJS helped us launch our SaaS platform 3 weeks ahead of schedule. Code quality and architecture are outstanding.",
    rating: 5,
  },
  {
    id: 2,
    name: "Marcus Rivera",
    role: "Product Lead at AndMine",
    initials: "MR",
    text: "Anil built our entire React Native app from scratch — it now has 100k+ downloads and a 4.8 star rating on both stores. His communication and problem-solving are top-tier.",
    rating: 5,
  },
  {
    id: 3,
    name: "Priya Sharma",
    role: "Founder at Pixel Craft Studio",
    initials: "PS",
    text: "Anil transformed our vision into pixel-perfect reality. His front-end skills are elite — every animation, every transition was exactly what we needed. We would hire him again without hesitation.",
    rating: 5,
  },
  {
    id: 4,
    name: "James O'Brien",
    role: "Engineering Manager at CloudBase",
    initials: "JO",
    text: "Anil architected a microservices system that scales effortlessly. His Docker and AWS expertise is impressive. He thinks and delivers like a senior engineer.",
    rating: 5,
  },
];

export default function TestimonialsSection() {
  const [active, setActive] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add("visible"); }),
      { threshold: 0.1 }
    );
    sectionRef.current?.querySelectorAll(".reveal").forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    const t = setInterval(() => setActive((p) => (p + 1) % testimonials.length), 6000);
    return () => clearInterval(t);
  }, []);

  const current = testimonials[active];

  return (
    <section id="testimonials" ref={sectionRef} className="section bg-[#F5F1EA] border-t border-[#D9D3C7]">
      <div className="container">
        <div className="mb-12 text-center reveal">
          <div className="inline-flex items-center gap-2 mb-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#2F5D50]" />
            <span className="section-tag">Endorsements</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#222222]">
            What collaborators say
          </h2>
        </div>

        <div className="reveal max-w-xl mx-auto">
          {/* Card */}
          <div className="card p-7 sm:p-9 relative shadow-xs" key={active}>
            {/* Stars */}
            <div className="flex gap-1 mb-4">
              {Array.from({ length: current.rating }).map((_, i) => (
                <svg key={i} className="w-4 h-4 text-[#2F5D50]" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                </svg>
              ))}
            </div>

            {/* Quote */}
            <p className="text-[#222222] text-base leading-relaxed mb-6 font-normal">
              &ldquo;{current.text}&rdquo;
            </p>

            {/* Author */}
            <div className="flex items-center gap-3 pt-4 border-t border-[#D9D3C7]">
              <div className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-semibold text-[#F5F1EA] bg-[#2F5D50] shrink-0">
                {current.initials}
              </div>
              <div>
                <p className="text-[#222222] font-semibold text-sm leading-snug">{current.name}</p>
                <p className="text-xs text-[#6B665E] leading-normal">{current.role}</p>
              </div>
            </div>
          </div>

          {/* Dots */}
          <div className="flex justify-center gap-2 mt-5">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setActive(i)}
                aria-label={`Testimonial ${i + 1}`}
                className="rounded-full transition-all duration-300 cursor-pointer"
                style={{
                  width: active === i ? "24px" : "6px",
                  height: "6px",
                  background: active === i ? "#2F5D50" : "#D9D3C7",
                }}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
