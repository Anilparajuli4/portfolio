"use client";
import { useEffect, useRef, useState } from "react";

const contactInfo = [
  {
    label: "Email",
    value: "anilparajuli580@gmail.com",
    href: "mailto:anilparajuli580@gmail.com",
    icon: (
      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    label: "Phone",
    value: "+977 9827497253",
    href: "tel:9827497253",
    icon: (
      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
      </svg>
    ),
  },
];

const socials = [
  {
    label: "GitHub",
    href: "https://github.com/Anilparajuli4",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
        <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/anil-parajuli-394168287/",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
  {
    label: "Twitter",
    href: "https://x.com",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
];

export default function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "needs_activation" | "error">("idle");
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add("visible"); }),
      { threshold: 0.05 }
    );
    sectionRef.current?.querySelectorAll(".reveal").forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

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
        setErrorMessage(data.message || "Failed to send message. Please try again.");
        setStatus("error");
        setTimeout(() => setStatus("idle"), 6000);
      }
    } catch {
      setErrorMessage("Network error. Please try again or email directly.");
      setStatus("error");
      setTimeout(() => setStatus("idle"), 5000);
    }
  };

  return (
    <section id="contact" ref={sectionRef} className="section bg-[#F5F1EA] border-t border-[#D9D3C7]">
      <div className="container">
        <div className="mb-14 text-center reveal">
          <div className="inline-flex items-center gap-2 mb-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#2F5D50]" />
            <span className="section-tag mb-0">Get In Touch</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#222222]">
            Let&apos;s start a conversation
          </h2>
          <p className="text-[#5A6360] mt-3 max-w-lg mx-auto text-base leading-relaxed">
            Have an upcoming project, open role, or architecture inquiry? I respond to all inquiries within 24 hours.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-7 items-start">
          {/* Left Column: Direct Info */}
          <div className="lg:col-span-2 reveal flex flex-col gap-4">
            {contactInfo.map((item) => (
              <div key={item.label} className="card p-4 flex items-center gap-3.5 shadow-xs">
                <div className="p-2.5 rounded-lg bg-[#2F5D50]/8 border border-[#2F5D50]/15 text-[#2F5D50] shrink-0">
                  {item.icon}
                </div>
                <div>
                  <p className="text-xs text-[#5A6360] font-mono mb-0.5">{item.label}</p>
                  {item.href ? (
                    <a href={item.href} className="text-sm text-[#222222] hover:text-[#2F5D50] transition-colors font-medium">
                      {item.value}
                    </a>
                  ) : (
                    <p className="text-sm text-[#222222] font-medium">{item.value}</p>
                  )}
                </div>
              </div>
            ))}

            {/* Availability Box */}
            <div className="card p-4 flex items-center gap-3.5 shadow-xs">
              <div className="p-2.5 rounded-lg bg-[#2F5D50]/8 border border-[#2F5D50]/15 text-[#2F5D50] shrink-0">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <p className="text-xs text-[#5A6360] font-mono mb-0.5">Current Status</p>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#2F5D50]" />
                  <span className="text-sm text-[#222222] font-medium">Available for select projects</span>
                </div>
              </div>
            </div>

            {/* Socials row */}
            <div className="flex gap-2.5 pt-2">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-lg border border-[#D9D3C7] bg-white text-[#5A6360] hover:text-[#2F5D50] hover:border-[#2F5D50] hover:bg-[#2F5D50]/4 transition-all text-xs font-medium"
                >
                  {s.icon}
                  <span>{s.label}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <form onSubmit={handleSubmit} className="lg:col-span-3 reveal card p-7 flex flex-col gap-4 shadow-xs">
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5">
                <label htmlFor="nameInput" className="text-xs font-medium text-[#222222]">Your Name</label>
                <input
                  id="nameInput"
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Jane Doe"
                  className="form-input"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label htmlFor="emailInput" className="text-xs font-medium text-[#222222]">Email Address</label>
                <input
                  id="emailInput"
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="jane@company.com"
                  className="form-input"
                />
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="subjectInput" className="text-xs font-medium text-[#222222]">Subject</label>
              <input
                id="subjectInput"
                type="text"
                required
                value={form.subject}
                onChange={(e) => setForm({ ...form, subject: e.target.value })}
                placeholder="Product Architecture / Contract Inquiry"
                className="form-input"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="messageInput" className="text-xs font-medium text-[#222222]">Message</label>
              <textarea
                id="messageInput"
                rows={5}
                required
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Tell me about your product, timeline, and goals..."
                className="form-input resize-none"
              />
            </div>

            <button
              type="submit"
              disabled={status !== "idle"}
              className={`flex items-center justify-center gap-2 py-3.5 rounded-lg font-semibold text-sm transition-all duration-200 cursor-pointer ${
                status === "sent"
                  ? "bg-[#2F5D50] text-[#F5F1EA]"
                  : "bg-[#2F5D50] text-[#F5F1EA] hover:bg-[#24483e]"
              } disabled:opacity-70`}
            >
              {status === "idle" && (
                <>
                  Send Message
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </>
              )}
              {status === "sending" && (
                <>
                  <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                  Sending…
                </>
              )}
              {status === "sent" && "✓ Message delivered. I will reply shortly."}
              {status === "error" && (errorMessage || "Failed to send message. Please try again.")}
              {status === "needs_activation" && (errorMessage || "Form requires one-time activation. Check inbox.")}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
