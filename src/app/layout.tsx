import type { Metadata } from "next";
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

export const metadata: Metadata = {
  title: "Anil Parajuli | Full-Stack Developer",
  description:
    "Full-Stack Software Developer specializing in React, React Native, Node.js, NestJS, Next.js, Express, Prisma, MongoDB, and PostgreSQL. Building scalable web & mobile apps.",
  keywords: [
    "Full-Stack Developer",
    "React",
    "Next.js",
    "NestJS",
    "Node.js",
    "React Native",
    "TypeScript",
    "PostgreSQL",
    "MongoDB",
    "Prisma",
    "Kathmandu",
    "Nepal",
    "Software Engineer",
  ],
  authors: [{ name: "Anil Parajuli" }],
  creator: "Anil Parajuli",
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Anil Parajuli | Full-Stack Developer",
    description: "Building scalable web & mobile apps with modern tech stacks.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Anil Parajuli | Full-Stack Developer",
    description: "Building scalable web & mobile apps with modern tech stacks.",
  },
  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
    shortcut: "/icon.svg",
    apple: "/icon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${firaCode.variable}`}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
