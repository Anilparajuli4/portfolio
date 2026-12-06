import type { Metadata, Viewport } from "next";
import { Inter, Fira_Code } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const firaCode = Fira_Code({
  subsets: ["latin"],
  variable: "--font-fira",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FAF8F5" },
    { media: "(prefers-color-scheme: dark)", color: "#0B1914" },
  ],
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://anilparajuli.com.np"),
  title: "Anil Parajuli | Full-Stack Web Developer",
  description:
    "Full-Stack Web Developer with 2+ years of experience specializing in React, Next.js, TypeScript, Node.js, and PostgreSQL. Based in Butwal, Nepal, available remotely worldwide.",
  keywords: [
    "Anil Parajuli",
    "Full-Stack Developer",
    "Web Developer Nepal",
    "React Developer",
    "Next.js Developer",
    "TypeScript Engineer",
    "Node.js Backend",
    "PostgreSQL",
    "Frontend Engineer",
    "Butwal Developer",
    "Remote Software Engineer",
  ],
  authors: [{ name: "Anil Parajuli", url: "https://anilparajuli.com.np" }],
  creator: "Anil Parajuli",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    title: "Anil Parajuli | Full-Stack Web Developer",
    description:
      "Full-Stack Developer building high-performance, accessible web applications. 2+ years experience, 10+ shipped projects.",
    url: "https://anilparajuli.com.np",
    siteName: "Anil Parajuli Portfolio",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/anil_parajuli.jpg",
        width: 800,
        height: 800,
        alt: "Anil Parajuli - Full-Stack Web Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Anil Parajuli | Full-Stack Web Developer",
    description:
      "Full-Stack Developer building high-performance web applications with React, Next.js, and TypeScript.",
    creator: "@Anilparajuli4",
    images: ["/anil_parajuli.jpg"],
  },
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
    shortcut: "/icon.svg",
    apple: "/icon.svg",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Anil Parajuli",
  jobTitle: "Full-Stack Web Developer",
  url: "https://anilparajuli.com.np",
  image: "https://anilparajuli.com.np/anil_parajuli.jpg",
  description:
    "Full-Stack Web Developer specializing in React, Next.js, TypeScript, Node.js, and scalable web architectures.",
  sameAs: [
    "https://github.com/Anilparajuli4",
    "https://www.linkedin.com/in/anil-parajuli-394168287/",
    "https://x.com",
  ],
  address: {
    "@type": "PostalAddress",
    addressLocality: "Butwal",
    addressCountry: "NP",
  },
  knowsAbout: [
    "JavaScript",
    "TypeScript",
    "React",
    "Next.js",
    "Node.js",
    "PostgreSQL",
    "MongoDB",
    "Tailwind CSS",
    "Full-Stack Web Development",
    "Web Performance & Accessibility",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${inter.variable} ${firaCode.variable}`}>
      <head>
        {/* Anti-FOUC Dark Mode script */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              try {
                const t = localStorage.getItem('theme');
                if (t === 'dark' || (!t && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
                  document.documentElement.classList.add('dark');
                } else {
                  document.documentElement.classList.remove('dark');
                }
              } catch (_) {}
            `,
          }}
        />
        {/* JSON-LD Person Structured Data for SEO */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="antialiased">
        {/* Accessible Skip Link */}
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
