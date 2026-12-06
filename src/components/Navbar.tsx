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
  const [isDark, setIsDark] = useState(() => {
    if (typeof document !== "undefined") {
      return document.documentElement.classList.contains("dark");
    }
    return false;
  });

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);

      // Lock to 'home' (About) at the top of the page
      if (window.scrollY < 100) {
        setActive("home");
        return;
      }

      // If scrolled to the very bottom, activate contact
      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 60
      ) {
        setActive("contact");
        return;
      }

      const ids = ["contact", "experience", "projects", "skills", "home"];
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 160 && rect.bottom >= 160) {
            setActive(id);
            break;
          }
        }
      }
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const toggleTheme = () => {
    const nextDark = !isDark;
    setIsDark(nextDark);
    if (nextDark) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  };

  const go = (href: string) => {
    setMenuOpen(false);
    const target = href.replace("#", "");
    document.getElementById(target)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-200 ${
        scrolled
          ? "bg-[#FAF8F5]/90 dark:bg-[#0B1914]/90 backdrop-blur-md border-b border-[#E5E7EB]/80 dark:border-[#1F3F34]/80 shadow-2xs"
          : "bg-transparent"
      }`}
      aria-label="Main Navigation"
    >
      <div className="container">
        <div className="flex items-center justify-between h-[68px]">

          {/* Unified Brand Logo: AP Monogram + Wordmark */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              go("#home");
            }}
            className="flex items-center gap-2.5 group select-none"
            aria-label="Anil Parajuli - Home"
          >
            <div className="w-8 h-8 rounded-xl bg-[#1B4D3E] dark:bg-[#22C55E] flex items-center justify-center text-white dark:text-[#0A1612] font-mono font-bold text-xs tracking-tight shadow-2xs group-hover:scale-105 transition-transform duration-200">
              AP
            </div>
            <div className="flex flex-col leading-none">
              <span className="font-bold text-[14.5px] tracking-tight text-[#111827] dark:text-[#F0FDF4] group-hover:text-[#1B4D3E] dark:group-hover:text-[#34D399] transition-colors">
                Anil Parajuli
              </span>
              <span className="text-[10px] font-mono text-[#5A6360] dark:text-[#94A79F] mt-0.5">
                Full-Stack Dev
              </span>
            </div>
          </a>

          {/* Center Navigation Links */}
          <ul className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => {
              const id = link.href.replace("#", "");
              const isSelected = active === id;
              return (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      go(link.href);
                    }}
                    className={`text-sm font-medium transition-all duration-150 py-1.5 px-2 rounded-lg ${
                      isSelected
                        ? "text-[#1B4D3E] dark:text-[#34D399] font-semibold bg-[#1B4D3E]/8 dark:bg-[#34D399]/10"
                        : "text-[#5A6360] dark:text-[#94A79F] hover:text-[#111827] dark:hover:text-[#F0FDF4]"
                    }`}
                  >
                    {link.label}
                  </a>
                </li>
              );
            })}
          </ul>

          {/* Right Action Section: Theme Toggle & Availability Badge */}
          <div className="flex items-center gap-3">
            {/* Theme Toggle Button */}
            <button
              onClick={toggleTheme}
              aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
              className="w-9 h-9 rounded-full border border-[#E5E7EB] dark:border-[#1F3F34] bg-white dark:bg-[#11261F] text-[#111827] dark:text-[#F0FDF4] flex items-center justify-center hover:border-[#CBD5E1] dark:hover:border-[#2F5A4B] transition-colors shadow-2xs cursor-pointer"
            >
              {isDark ? (
                /* Sun Icon */
                <svg className="w-4 h-4 text-[#F59E0B]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              ) : (
                /* Moon Icon */
                <svg className="w-4 h-4 text-[#1B4D3E]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                </svg>
              )}
            </button>

            {/* Right Badge: Available for work */}
            <div className="hidden sm:inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#E5E7EB] dark:border-[#1F3F34] bg-white dark:bg-[#11261F] text-xs font-medium text-[#111827] dark:text-[#F0FDF4] shadow-2xs">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#22C55E] opacity-50" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#22C55E]" />
              </span>
              Available for work
            </div>

            {/* Mobile hamburger */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="md:hidden p-2 rounded-lg text-[#111827] dark:text-[#F0FDF4] hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
              aria-label="Toggle navigation menu"
              aria-expanded={menuOpen}
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                {menuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer */}
      {menuOpen && (
        <div className="md:hidden bg-[#FAF8F5] dark:bg-[#0B1914] border-b border-[#E5E7EB] dark:border-[#1F3F34] px-6 py-4 flex flex-col gap-3 shadow-md">
          {navLinks.map((link) => {
            const id = link.href.replace("#", "");
            const isSelected = active === id;
            return (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  go(link.href);
                }}
                className={`text-sm font-medium py-1.5 transition-colors ${
                  isSelected
                    ? "text-[#1B4D3E] dark:text-[#34D399] font-bold"
                    : "text-[#111827] dark:text-[#F0FDF4]"
                }`}
              >
                {link.label}
              </a>
            );
          })}
          <div className="pt-2 border-t border-[#E5E7EB] dark:border-[#1F3F34] flex items-center justify-between">
            <div className="flex items-center gap-2 text-xs font-medium text-[#111827] dark:text-[#F0FDF4]">
              <span className="w-2 h-2 rounded-full bg-[#22C55E]" />
              Available for work
            </div>
            <button
              onClick={toggleTheme}
              className="text-xs font-medium text-[#1B4D3E] dark:text-[#34D399] py-1 px-2.5 rounded-md bg-[#1B4D3E]/10 dark:bg-[#34D399]/10"
            >
              {isDark ? "Light Mode" : "Dark Mode"}
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
