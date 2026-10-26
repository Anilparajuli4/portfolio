"use client";
import { useState, useEffect } from "react";

const navLinks = [
  { label: "About", href: "#home" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
      const ids = ["home", "skills", "projects", "experience", "contact"];
      for (const id of [...ids].reverse()) {
        const el = document.getElementById(id);
        if (el && window.scrollY >= el.offsetTop - 120) {
          setActive(id);
          break;
        }
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const go = (href: string) => {
    setMenuOpen(false);
    const target = href.replace("#", "");
    document.getElementById(target)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-200 ${
        scrolled ? "bg-[#FAF8F5]/90 backdrop-blur-md border-b border-[#E5E7EB]/80" : "bg-transparent"
      }`}
    >
      <div className="container">
        <div className="flex items-center justify-between h-[68px]">

          {/* Logo </> */}
          <a
            href="#home"
            onClick={(e) => { e.preventDefault(); go("#home"); }}
            className="flex items-center gap-1 font-mono text-xl font-black text-[#111827] select-none hover:opacity-85 transition-opacity"
            aria-label="Anil Parajuli Home"
          >
            <span className="text-[#1B4D3E] font-extrabold">&lt;/&gt;</span>
          </a>

          {/* Center Navigation Links */}
          <ul className="hidden md:flex items-center gap-7">
            {navLinks.map((link) => {
              const id = link.href.replace("#", "");
              const isSelected = active === id;
              return (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={(e) => { e.preventDefault(); go(link.href); }}
                    className={`text-sm font-medium transition-colors ${
                      isSelected
                        ? "text-[#1B4D3E] font-semibold"
                        : "text-[#4B5563] hover:text-[#111827]"
                    }`}
                  >
                    {link.label}
                  </a>
                </li>
              );
            })}
          </ul>

          {/* Right Badge: Available for work */}
          <div className="hidden sm:inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#E5E7EB] bg-white text-xs font-medium text-[#111827] shadow-2xs">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#22C55E] opacity-50" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#22C55E]" />
            </span>
            Available for work
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden p-2 rounded-lg text-[#111827] hover:bg-black/5"
            aria-label="Toggle navigation menu"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              {menuOpen
                ? <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                : <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              }
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {menuOpen && (
        <div className="md:hidden bg-[#FAF8F5] border-b border-[#E5E7EB] px-6 py-4 flex flex-col gap-3 shadow-md">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={(e) => { e.preventDefault(); go(link.href); }}
              className="text-sm font-medium text-[#111827] py-1.5"
            >
              {link.label}
            </a>
          ))}
          <div className="pt-2 border-t border-[#E5E7EB] flex items-center gap-2 text-xs font-medium text-[#111827]">
            <span className="w-2 h-2 rounded-full bg-[#22C55E]" />
            Available for work
          </div>
        </div>
      )}
    </nav>
  );
}
