"use client";
import { useState } from "react";
import Image from "next/image";

interface Testimonial {
  id: number;
  name: string;
  role: string;
  company: string;
  location: string;
  image?: string;
  initials: string;
  quote: string;
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Martin Hiller",
    role: "Product Lead",
    company: "AndMine",
    location: "Melbourne, Australia",
    image: "/testimonial_martin.jpg",
    initials: "MH",
    quote:
      "Anil engineered the Crash Guys claim tracking system and cut API response latency by 40%. His ability to architect robust Next.js applications, optimize Postgres queries, and deliver on tight deadlines made him an invaluable asset to our Melbourne product team.",
  },
  {
    id: 2,
    name: "Bibek Pangeni",
    role: "Founder & Creative Lead",
    company: "BSquare Group",
    location: "Melbourne, Australia",
    initials: "BP",
    quote:
      "Anil built our entire digital ordering and reservation platform from scratch. The mobile experience is blazing fast with a 98% Lighthouse score, and direct customer bookings jumped noticeably within weeks of launch.",
  },
  {
    id: 3,
    name: "Priya Sharma",
    role: "Lead UI/UX Designer",
    company: "Pixxi Craft Studio",
    location: "Butwal, Nepal",
    initials: "PS",
    quote:
      "Working with Anil is an absolute pleasure. He translated complex Figma component libraries into pixel-perfect, WCAG AA accessible React code with 35% less bundle overhead. His attention to detail is truly exceptional.",
  },
];

export default function TestimonialAndContactSection() {
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "needs_activation" | "error">("idle");
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [errorMessage, setErrorMessage] = useState("");

  const current = testimonials[activeTestimonial];

  const handlePrev = () => {
    setActiveTestimonial((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveTestimonial((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    setErrorMessage("");

    try {
      const response = await fetch("https://formsubmit.co/ajax/anilparajuli580@gmail.com", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          "Sender Name": form.name,
          "Sender Email": form.email,
          email: form.email,
          _replyto: form.email,
          Subject: form.subject || `New message from ${form.name}`,
          _subject: `Portfolio Message from ${form.name} (${form.email}) - ${form.subject || "General Inquiry"}`,
          Message: form.message,
          "Direct Reply Email": form.email,
          _template: "table",
          _captcha: "false",
        }),
      });

      const data = await response.json().catch(() => ({}));

      if (data.success === "true" || data.success === true) {
        setStatus("sent");
        setForm({ name: "", email: "", subject: "", message: "" });
      } else if (data.message && data.message.toLowerCase().includes("activation")) {
        setStatus("needs_activation");
        setErrorMessage(data.message);
      } else {
        setErrorMessage(data.message || "Failed to send message. Please try again or send via Gmail.");
        setStatus("error");
        setTimeout(() => setStatus("idle"), 6000);
      }
    } catch {
      setErrorMessage("Network error. Please check your connection or send directly via Gmail.");
      setStatus("error");
      setTimeout(() => setStatus("idle"), 6000);
    }
  };

  return (
    <section id="contact" className="section pt-4 pb-16">
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">

          {/* LEFT: Testimonials (5 cols) */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div className="mb-6">
              <div className="section-kicker">
                <span className="w-4 h-0.5 bg-[#1B4D3E] dark:bg-[#34D399]" />
                Testimonials
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#111827] dark:text-[#F0FDF4] mt-1.5">
                What collaborators say
              </h2>
              <p className="text-[#5A6360] dark:text-[#94A79F] text-sm mt-1">
                Feedback from engineering leaders, product managers, and design partners.
              </p>
            </div>

            {/* Testimonial Card with Natural Flow & Zero Awkward Gaps */}
            <div className="card-white p-6 sm:p-7 relative flex flex-col justify-between min-h-[300px]">
              {/* Quote Content */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-3xl text-[#1B4D3E] dark:text-[#34D399] font-serif leading-none font-bold">
                    “
                  </span>
                  <div className="flex items-center gap-1 text-[11px] font-mono text-[#5A6360] dark:text-[#94A79F]">
                    <span>0{activeTestimonial + 1}</span>
                    <span>/</span>
                    <span>0{testimonials.length}</span>
                  </div>
                </div>

                <p className="text-xs sm:text-[13px] text-[#374151] dark:text-[#D1D5DB] leading-relaxed font-normal min-h-[105px]">
                  {current.quote}
                </p>
              </div>

              {/* Bottom part: Author Info & Navigation Controls */}
              <div className="pt-4 mt-4 border-t border-[#E5E7EB] dark:border-[#1F3F34] flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  {/* Avatar or Initials badge */}
                  {current.image ? (
                    <div className="relative w-11 h-11 rounded-full overflow-hidden border border-[#E5E7EB] dark:border-[#1F3F34] shrink-0 bg-neutral-100 dark:bg-neutral-800">
                      <Image
                        src={current.image}
                        alt={current.name}
                        width={44}
                        height={44}
                        unoptimized
                        className="w-full h-full object-cover"
                      />
                    </div>
                  ) : (
                    <div className="w-11 h-11 rounded-full bg-[#1B4D3E]/10 dark:bg-[#34D399]/20 border border-[#1B4D3E]/20 dark:border-[#34D399]/30 text-[#1B4D3E] dark:text-[#34D399] font-bold text-xs flex items-center justify-center shrink-0">
                      {current.initials}
                    </div>
                  )}

                  <div className="leading-tight">
                    <span className="font-bold text-xs sm:text-sm text-[#111827] dark:text-[#F0FDF4] block">
                      {current.name}
                    </span>
                    <span className="text-[11px] text-[#1B4D3E] dark:text-[#34D399] font-medium block">
                      {current.role} · {current.company}
                    </span>
                    <span className="text-[10px] text-[#5A6360] dark:text-[#94A79F] block">
                      {current.location}
                    </span>
                  </div>
                </div>

                {/* Arrows and Dots Controls */}
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    onClick={handlePrev}
                    aria-label="Previous testimonial"
                    className="w-7 h-7 rounded-full border border-[#E5E7EB] dark:border-[#1F3F34] flex items-center justify-center text-[#5A6360] dark:text-[#94A79F] hover:text-[#111827] dark:hover:text-[#F0FDF4] hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors cursor-pointer"
                  >
                    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                    </svg>
                  </button>
                  <button
                    onClick={handleNext}
                    aria-label="Next testimonial"
                    className="w-7 h-7 rounded-full border border-[#E5E7EB] dark:border-[#1F3F34] flex items-center justify-center text-[#5A6360] dark:text-[#94A79F] hover:text-[#111827] dark:hover:text-[#F0FDF4] hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors cursor-pointer"
                  >
                    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT: Contact Form (7 cols) */}
          <div className="lg:col-span-7 relative">
            {/* Sparkle doodle top-right */}
            <div className="absolute -top-2 right-2 text-[#1B4D3E] dark:text-[#34D399] select-none pointer-events-none">
              <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" d="M12 2v4M4.93 5.93l2.83 2.83M20.07 5.93l-2.83 2.83" />
              </svg>
            </div>

            <div className="mb-6">
              <div className="section-kicker">
                <span className="w-4 h-0.5 bg-[#1B4D3E] dark:bg-[#34D399]" />
                Get In Touch
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#111827] dark:text-[#F0FDF4] mt-1.5">
                Let&apos;s start a conversation
              </h2>
              <p className="text-[#5A6360] dark:text-[#94A79F] text-sm mt-1">
                Have an engineering project in mind or discussing a new opportunity? Send a direct message.
              </p>
            </div>

            {/* Response-time Guarantee Note */}
            <div className="flex items-center gap-2 text-xs text-[#166534] dark:text-[#34D399] font-medium bg-[#1B4D3E]/8 dark:bg-[#34D399]/10 px-3.5 py-2.5 rounded-xl border border-[#1B4D3E]/15 dark:border-[#34D399]/20 mb-4">
              <span className="text-sm">⚡</span>
              <span>Typically reply within 24 hours · Available for remote contracts and engineering roles</span>
            </div>

            {/* Success State Screen */}
            {status === "sent" ? (
              <div className="card-white p-7 text-center flex flex-col items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-[#166534] dark:bg-[#22C55E] text-white dark:text-[#0A1612] flex items-center justify-center font-bold text-xl shadow-xs">
                  ✓
                </div>
                <div>
                  <h3 className="text-base font-bold text-[#111827] dark:text-[#F0FDF4]">
                    Thank you! Your message has been sent.
                  </h3>
                  <p className="text-xs text-[#5A6360] dark:text-[#94A79F] mt-1.5 max-w-md">
                    Your inquiry has been delivered directly to Anil&apos;s email. You will receive a direct reply within 24 hours.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setStatus("idle")}
                  className="mt-3 text-xs font-semibold text-[#1B4D3E] dark:text-[#34D399] hover:underline cursor-pointer"
                >
                  ← Send another message
                </button>
              </div>
            ) : (
              /* Form with Visible Labels */
              <form onSubmit={handleSubmit} className="flex flex-col gap-3.5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label htmlFor="contact-name" className="block text-xs font-semibold text-[#111827] dark:text-[#F0FDF4] mb-1.5">
                      Your Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      placeholder="e.g. Martin Hiller"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5E7EB] dark:border-[#1F3F34] bg-white dark:bg-[#0E221B] text-sm text-[#111827] dark:text-[#F0FDF4] placeholder-[#5A6360] dark:placeholder-[#6D857B] outline-none focus:border-[#1B4D3E] dark:focus:border-[#34D399] transition-colors"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-email" className="block text-xs font-semibold text-[#111827] dark:text-[#F0FDF4] mb-1.5">
                      Email Address <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      placeholder="e.g. martin@andmine.com"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5E7EB] dark:border-[#1F3F34] bg-white dark:bg-[#0E221B] text-sm text-[#111827] dark:text-[#F0FDF4] placeholder-[#5A6360] dark:placeholder-[#6D857B] outline-none focus:border-[#1B4D3E] dark:focus:border-[#34D399] transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-subject" className="block text-xs font-semibold text-[#111827] dark:text-[#F0FDF4] mb-1.5">
                    Subject <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    required
                    placeholder="e.g. Full-Stack Engineering Contract / Project Inquiry"
                    value={form.subject}
                    onChange={(e) => setForm({ ...form, subject: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5E7EB] dark:border-[#1F3F34] bg-white dark:bg-[#0E221B] text-sm text-[#111827] dark:text-[#F0FDF4] placeholder-[#5A6360] dark:placeholder-[#6D857B] outline-none focus:border-[#1B4D3E] dark:focus:border-[#34D399] transition-colors"
                  />
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-xs font-semibold text-[#111827] dark:text-[#F0FDF4] mb-1.5">
                    Your Message <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    placeholder="Describe your project, timeline, deliverables, or team requirements..."
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5E7EB] dark:border-[#1F3F34] bg-white dark:bg-[#0E221B] text-sm text-[#111827] dark:text-[#F0FDF4] placeholder-[#5A6360] dark:placeholder-[#6D857B] outline-none focus:border-[#1B4D3E] dark:focus:border-[#34D399] transition-colors resize-none"
                  />
                </div>

                {/* Form Footer: email on left, Send Message on right */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
                  <a
                    href="mailto:anilparajuli580@gmail.com"
                    className="inline-flex items-center gap-1.5 text-xs text-[#1B4D3E] dark:text-[#34D399] hover:underline font-semibold"
                  >
                    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                    anilparajuli580@gmail.com
                  </a>

                  <button
                    type="submit"
                    disabled={status === "sending"}
                    className={`btn-green-pill py-2.5 px-6 self-start sm:self-auto text-xs ${
                      status === "error" ? "bg-red-600 hover:bg-red-700" : ""
                    }`}
                  >
                    {status === "idle" && (
                      <>
                        <svg className="w-3.5 h-3.5 -rotate-45" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                        </svg>
                        Send Message
                      </>
                    )}
                    {status === "sending" && "Sending…"}
                    {status === "needs_activation" && "Waiting for Activation"}
                    {status === "error" && "✕ Failed to send"}
                  </button>
                </div>

                {status === "needs_activation" && (
                  <div className="text-xs text-amber-900 bg-amber-50 border border-amber-300 rounded-xl p-3.5 mt-2 flex flex-col gap-2">
                    <div className="flex items-center gap-2 font-bold text-amber-950">
                      <svg className="w-4 h-4 text-amber-600 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                      </svg>
                      <span>One-Time Form Activation Required</span>
                    </div>
                    <p className="text-[11px] leading-relaxed text-amber-800">
                      FormSubmit sent a confirmation email to <strong>anilparajuli580@gmail.com</strong>. Please check your inbox (or Spam/Promotions folder) and click <strong>&quot;Activate Form&quot;</strong> once. After that, all submissions will go directly to your inbox automatically!
                    </p>
                    <div className="pt-1">
                      <a
                        href={`https://mail.google.com/mail/?view=cm&fs=1&to=anilparajuli580@gmail.com&su=${encodeURIComponent(`Portfolio Message: ${form.subject || "Inquiry"} (from ${form.name})`)}&body=${encodeURIComponent(`Sender Name: ${form.name}\nSender Email: ${form.email}\nSubject: ${form.subject || "General Inquiry"}\n\nMessage:\n${form.message}`)}`}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#1B4D3E] text-white text-[11px] font-semibold hover:bg-[#143A2F] transition-colors"
                      >
                        <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-3.819V11.73L12 16.64l-6.545-4.91v9.273H1.636A1.636 1.636 0 0 1 0 19.366V5.457c0-2.023 2.309-3.178 3.927-1.964L5.455 4.64 12 9.548l6.545-4.91 1.528-1.145C21.69 2.28 24 3.434 24 5.457z"/>
                        </svg>
                        Send directly via Gmail Web Compose &rarr;
                      </a>
                    </div>
                  </div>
                )}

                {status === "error" && (
                  <div className="text-xs text-red-700 bg-red-50 border border-red-200 rounded-xl p-3 mt-1 flex flex-col gap-2">
                    <p className="font-medium">
                      {errorMessage || "Failed to send message. Please try sending directly via Gmail."}
                    </p>
                    <a
                      href={`https://mail.google.com/mail/?view=cm&fs=1&to=anilparajuli580@gmail.com&su=${encodeURIComponent(`Portfolio Message: ${form.subject || "Inquiry"} (from ${form.name})`)}&body=${encodeURIComponent(`Sender Name: ${form.name}\nSender Email: ${form.email}\nSubject: ${form.subject || "General Inquiry"}\n\nMessage:\n${form.message}`)}`}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1B4D3E] hover:underline"
                    >
                      Click here to open and send via Gmail &rarr;
                    </a>
                  </div>
                )}
              </form>
            )}
          </div>

        </div>
      </div>
    </section>
  );
}
