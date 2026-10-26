"use client";
import { useState } from "react";
import Image from "next/image";

const testimonials = [
  {
    id: 1,
    name: "Martin Hiller",
    role: "Product Lead @ AndMine",
    image: "/testimonial_martin.jpg",
    text: "Anil delivered our project on time with excellent code quality and clear communication. Highly recommended!",
  },
  {
    id: 2,
    name: "Sarah Chen",
    role: "CTO @ TechNova",
    image: "/testimonial_martin.jpg",
    text: "Anil architected our microservices with impressive speed and precision. A natural problem solver and leader.",
  },
  {
    id: 3,
    name: "Priya Sharma",
    role: "Founder @ Pixel Craft Studio",
    image: "/testimonial_martin.jpg",
    text: "Pixel-perfect implementation and delightful animations. Anil brought our designs to life with ease.",
  },
];

export default function TestimonialAndContactSection() {
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "needs_activation" | "error">("idle");
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [errorMessage, setErrorMessage] = useState("");

  const current = testimonials[activeTestimonial];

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
        setTimeout(() => setStatus("idle"), 6000);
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
                <span className="w-4 h-0.5 bg-[#1B4D3E]" />
                Testimonials
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#111827] mt-1.5">
                What collaborators say
              </h2>
            </div>

            {/* Testimonial Card */}
            <div className="card-white p-6 sm:p-7 relative flex flex-col justify-between min-h-[280px]">
              {/* Top part: Avatar + Quote text */}
              <div className="flex items-start gap-4">
                {/* Author Avatar */}
                <div className="relative w-14 h-14 rounded-full overflow-hidden border border-[#E5E7EB] shrink-0 bg-neutral-100">
                  <Image
                    src={current.image}
                    alt={current.name}
                    width={56}
                    height={56}
                    unoptimized
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Quote with green quote mark */}
                <div className="flex-1">
                  <div className="text-2xl text-[#1B4D3E] font-serif leading-none mb-1 font-bold">
                    “
                  </div>
                  <p className="text-xs sm:text-[13px] text-[#374151] leading-relaxed font-normal">
                    {current.text}
                  </p>
                </div>
              </div>

              {/* Bottom part: Name, LinkedIn & Carousel Dots */}
              <div className="pt-4 mt-6 border-t border-[#E5E7EB] flex items-center justify-between">
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="font-bold text-xs text-[#111827]">{current.name}</span>
                    <a
                      href="https://linkedin.com"
                      target="_blank"
                      rel="noreferrer"
                      aria-label="LinkedIn Profile"
                      className="text-[#0A66C2] hover:opacity-80"
                    >
                      <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                      </svg>
                    </a>
                  </div>
                  <p className="text-[11px] text-[#6B7280]">{current.role}</p>
                </div>

                {/* Dots indicator */}
                <div className="flex items-center gap-1.5">
                  {testimonials.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setActiveTestimonial(i)}
                      aria-label={`Show testimonial ${i + 1}`}
                      className={`h-2 rounded-full transition-all cursor-pointer ${
                        activeTestimonial === i
                          ? "w-5 bg-[#1B4D3E]"
                          : "w-2 bg-[#D1D5DB]"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT: Contact Form (7 cols) */}
          <div className="lg:col-span-7 relative">
            {/* Sparkle doodle top-right */}
            <div className="absolute -top-2 right-2 text-[#1B4D3E] select-none pointer-events-none">
              <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" d="M12 2v4M4.93 5.93l2.83 2.83M20.07 5.93l-2.83 2.83" />
              </svg>
            </div>

            <div className="mb-6">
              <div className="section-kicker">
                <span className="w-4 h-0.5 bg-[#1B4D3E]" />
                Get In Touch
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#111827] mt-1.5">
                Let&apos;s start a conversation
              </h2>
              <p className="text-[#6B7280] text-sm mt-1">
                Have a project in mind or just want to say hi? Feel free to reach out.
              </p>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="flex flex-col gap-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  type="text"
                  required
                  placeholder="Name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-[#E5E7EB] bg-white text-sm text-[#111827] placeholder-[#9CA3AF] outline-none focus:border-[#1B4D3E] transition-colors"
                />
                <input
                  type="email"
                  required
                  placeholder="Email Address"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-[#E5E7EB] bg-white text-sm text-[#111827] placeholder-[#9CA3AF] outline-none focus:border-[#1B4D3E] transition-colors"
                />
              </div>

              <input
                type="text"
                required
                placeholder="Subject"
                value={form.subject}
                onChange={(e) => setForm({ ...form, subject: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl border border-[#E5E7EB] bg-white text-sm text-[#111827] placeholder-[#9CA3AF] outline-none focus:border-[#1B4D3E] transition-colors"
              />

              <textarea
                rows={4}
                required
                placeholder="Your Message..."
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl border border-[#E5E7EB] bg-white text-sm text-[#111827] placeholder-[#9CA3AF] outline-none focus:border-[#1B4D3E] transition-colors resize-none"
              />

              {/* Form Footer: email on left, Send Message on right */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
                <a
                  href="mailto:anilparajuli580@gmail.com"
                  className="inline-flex items-center gap-1.5 text-xs text-[#1B4D3E] hover:underline font-medium"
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
                  {status === "sent" && "✓ Message Sent!"}
                  {status === "needs_activation" && "Waiting for Activation"}
                  {status === "error" && "✕ Failed to send"}
                </button>
              </div>

              {status === "sent" && (
                <p className="text-xs text-green-700 font-medium bg-green-50 border border-green-200 rounded-lg p-2.5 mt-1">
                  ✓ Thank you! Your message has been sent directly to Anil&apos;s email.
                </p>
              )}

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
          </div>

        </div>
      </div>
    </section>
  );
}
