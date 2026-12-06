"use client";

const navLinks = [
  { label: "About", href: "#home" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const go = (href: string) => {
    document.getElementById(href.replace("#", ""))?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="border-t border-[#E5E7EB] dark:border-[#1F3F34] pt-10 pb-8 bg-[#FAF8F5] dark:bg-[#0B1914] transition-colors duration-200">
      <div className="container">
        {/* Main Footer Row */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8">

          {/* Unified Brand Logo: AP Monogram + Wordmark */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              go("#home");
            }}
            className="flex items-center gap-2.5 group select-none"
            aria-label="Anil Parajuli Home"
          >
            <div className="w-8 h-8 rounded-xl bg-[#1B4D3E] dark:bg-[#22C55E] flex items-center justify-center text-white dark:text-[#0A1612] font-mono font-bold text-xs tracking-tight shadow-2xs group-hover:scale-105 transition-transform duration-200">
              AP
            </div>
            <div className="flex flex-col leading-none">
              <span className="font-bold text-sm tracking-tight text-[#111827] dark:text-[#F0FDF4] group-hover:text-[#1B4D3E] dark:group-hover:text-[#34D399] transition-colors">
                Anil Parajuli
              </span>
              <span className="text-[10px] font-mono text-[#5A6360] dark:text-[#94A79F] mt-0.5">
                Full-Stack Dev
              </span>
            </div>
          </a>

          {/* Center: Navigation Links */}
          <ul className="flex items-center gap-6 text-sm font-medium text-[#5A6360] dark:text-[#94A79F]">
            {navLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    go(link.href);
                  }}
                  className="hover:text-[#111827] dark:hover:text-[#F0FDF4] transition-colors"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          {/* Right: Social Icons */}
          <div className="flex items-center gap-4 text-[#111827] dark:text-[#F0FDF4]">
            <a
              href="https://github.com/Anilparajuli4"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub Profile"
              className="hover:text-[#1B4D3E] dark:hover:text-[#34D399] transition-colors"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
              </svg>
            </a>
            <a
              href="https://www.linkedin.com/in/anil-parajuli-394168287/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn Profile"
              className="hover:text-[#1B4D3E] dark:hover:text-[#34D399] transition-colors"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </svg>
            </a>
            <a
              href="https://x.com"
              target="_blank"
              rel="noreferrer"
              aria-label="X Profile"
              className="hover:text-[#1B4D3E] dark:hover:text-[#34D399] transition-colors"
            >
              <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </a>
          </div>
        </div>

        {/* Centered copyright notice */}
        <div className="pt-6 border-t border-[#E5E7EB] dark:border-[#1F3F34] text-center text-xs text-[#5A6360] dark:text-[#94A79F]">
          © {currentYear} Anil Parajuli. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
