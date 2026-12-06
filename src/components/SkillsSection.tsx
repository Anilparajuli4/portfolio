"use client";

interface SkillItem {
  name: string;
  usedIn: string;
  svg: React.ReactNode;
}

interface SkillCategory {
  title: string;
  icon: React.ReactNode;
  iconColor: string;
  skills: SkillItem[];
}

const skillCategories: SkillCategory[] = [
  {
    title: "Frontend",
    iconColor: "text-[#2563EB]",
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
    skills: [
      {
        name: "React",
        usedIn: "Crash Guys & BSquare",
        svg: (
          <svg viewBox="-11.5 -10.232 23 20.463" className="w-7 h-7" fill="#00D8FF">
            <circle cx="0" cy="0" r="2.05" />
            <g stroke="#00D8FF" strokeWidth="1" fill="none">
              <ellipse rx="11" ry="4.2" />
              <ellipse rx="11" ry="4.2" transform="rotate(60)" />
              <ellipse rx="11" ry="4.2" transform="rotate(120)" />
            </g>
          </svg>
        ),
      },
      {
        name: "Next.js",
        usedIn: "SubPasal & BSquare",
        svg: (
          <svg viewBox="0 0 180 180" className="w-6 h-6" fill="none">
            <circle cx="90" cy="90" r="90" fill="#000000" />
            <path d="M149.508 157.52L69.142 54H54V125.97H66.1136V69.3836L139.999 164.845C143.333 162.614 146.509 160.165 149.508 157.52Z" fill="url(#nextjs-grad-skill)" />
            <path d="M115.89 54H128V126H115.89V54Z" fill="url(#nextjs-grad2-skill)" />
            <defs>
              <linearGradient id="nextjs-grad-skill" x1="109" y1="116.5" x2="144.5" y2="160.5" gradientUnits="userSpaceOnUse">
                <stop stopColor="white" />
                <stop offset="1" stopColor="white" stopOpacity="0" />
              </linearGradient>
              <linearGradient id="nextjs-grad2-skill" x1="121.945" y1="54" x2="121.945" y2="103" gradientUnits="userSpaceOnUse">
                <stop stopColor="white" />
                <stop offset="1" stopColor="white" stopOpacity="0" />
              </linearGradient>
            </defs>
          </svg>
        ),
      },
      {
        name: "TypeScript",
        usedIn: "All Production Apps",
        svg: (
          <svg viewBox="0 0 128 128" className="w-6 h-6">
            <rect width="128" height="128" rx="14" fill="#3178C6" />
            <path fill="#FFFFFF" d="M74.1 63.8h13.2v42.4h11.9V63.8h13.2V53.2H74.1v10.6zm-17.6 15.3c-2.4-1.7-5.5-2.6-9.1-2.6-3.1 0-5.5.7-7.2 2.1-1.7 1.4-2.5 3.3-2.5 5.7 0 2.2.8 4 2.4 5.2 1.6 1.3 4.4 2.5 8.4 3.7 5.7 1.7 10 3.7 12.8 5.9 2.8 2.2 4.2 5.5 4.2 9.8 0 4.8-1.9 8.7-5.8 11.6-3.8 2.9-9.1 4.4-15.7 4.4-4.8 0-9.2-.9-13.3-2.6-4.1-1.7-7.4-4.2-9.9-7.4l8.3-7.5c1.8 2.3 4 4.1 6.6 5.3 2.6 1.2 5.4 1.8 8.4 1.8 3.5 0 6.2-.8 8.1-2.4 1.9-1.6 2.8-3.7 2.8-6.3 0-2.2-.8-3.9-2.5-5.2-1.7-1.3-4.5-2.5-8.5-3.8-5.5-1.7-9.6-3.6-12.3-5.8-2.7-2.1-4.1-5.3-4.1-9.4 0-4.6 1.8-8.3 5.5-11.1 3.7-2.8 8.7-4.2 14.9-4.2 4.4 0 8.4.7 12 2.2 3.6 1.5 6.6 3.6 8.9 6.3l-7.7 8.5z" />
          </svg>
        ),
      },
      {
        name: "Tailwind",
        usedIn: "Claim Tracker UI",
        svg: (
          <svg viewBox="0 0 24 24" className="w-6 h-6" fill="#06B6D4">
            <path d="M12.001 4.8c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624C13.666 10.618 15.027 12 18.001 12c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C16.337 6.182 14.976 4.8 12.001 4.8zm-6 7.2c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624C7.666 17.818 9.027 19.2 12.001 19.2c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C10.337 13.382 8.976 12 6.001 12z" />
          </svg>
        ),
      },
    ],
  },
  {
    title: "Backend",
    iconColor: "text-[#16A34A]",
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
      </svg>
    ),
    skills: [
      {
        name: "Node.js",
        usedIn: "BSquare APIs",
        svg: (
          <svg viewBox="0 0 24 24" className="w-6 h-6" fill="#5FA04E">
            <path d="M11.998 24c-.321 0-.641-.084-.922-.247l-3.826-2.215c-.42-.24-.492-.76-.239-1.182.246-.423.774-.482 1.187-.243l3.799 2.2 9.213-5.337V6.309l-9.212-5.31-9.213 5.31v10.654l2.58-1.492c.418-.242.955-.101 1.196.319.24.421.099.957-.323 1.198l-3.003 1.737c-.282.163-.603.247-.923.247s-.642-.084-.923-.247c-.563-.326-.91-.928-.91-1.579V5.882c0-.651.347-1.253.91-1.579L11.076.247c.563-.329 1.282-.329 1.846 0l9.998 5.762c.563.326.91.928.91 1.579v11.524c0 .651-.347 1.253-.91 1.579l-9.998 5.762c-.281.163-.602.247-.924.247zm-1.077-8.156c-.22 0-.441-.059-.64-.176l-2.827-1.632c-.419-.241-.561-.777-.32-1.196.241-.419.777-.561 1.196-.32l2.251 1.3 6.945-4.01-6.945-4.01-6.945 4.01v4.86c0 .484-.392.876-.876.876s-.876-.392-.876-.876V9.434c0-.306.16-.588.423-.74l8.223-4.747c.28-.162.625-.162.905 0l8.223 4.747c.263.152.423.434.423.74v7.412c0 .306-.16.588-.423.74l-8.223 4.748c-.14.081-.295.122-.452.122v-.012z" />
          </svg>
        ),
      },
      {
        name: "Python",
        usedIn: "Data & Automation",
        svg: (
          <svg viewBox="0 0 128 128" className="w-6 h-6">
            <path fill="#3776AB" d="M63.2 2c-15.5 0-25 6.7-25 19.8v14.4h25.7v3.6H26.3C12.4 39.8 0 49.3 0 65.4c0 16 10.6 25.1 24.3 25.1h8.3v-11.7c0-13.8 11.8-25.1 25.6-25.1H84V38c0-14.7-12-25.4-20.8-26.6V2zm-9.3 7.8c2.6 0 4.8 2.1 4.8 4.8 0 2.6-2.1 4.8-4.8 4.8-2.6 0-4.8-2.1-4.8-4.8 0-2.6 2.2-4.8 4.8-4.8z" />
            <path fill="#FFD43B" d="M64.8 126c15.5 0 25-6.7 25-19.8V91.8H64.1v-3.6h37.6c13.9 0 26.3-9.5 26.3-25.6 0-16-10.6-25.1-24.3-25.1h-8.3v11.7c0 13.8-11.8 25.1-25.6 25.1H44V90c0 14.7 12 25.4 20.8 26.6v9.4zm9.3-7.8c-2.6 0-4.8-2.1-4.8-4.8 0-2.6 2.1-4.8 4.8-4.8 2.6 0 4.8 2.1 4.8 4.8 0 2.6-2.2 4.8-4.8 4.8z" />
          </svg>
        ),
      },
      {
        name: "Django",
        usedIn: "Backend Services",
        svg: (
          <svg viewBox="0 0 24 24" className="w-6 h-6" fill="#092E20">
            <path d="M11.146 0h3.333v16.48c-.625.074-1.125.11-1.5.11-2.458 0-3.959-.974-4.521-2.922h-.073c-.771 1.838-2.292 2.922-4.563 2.922C1.521 16.59 0 14.99 0 12.068c0-3.094 1.708-4.786 4.146-4.786 1.958 0 3.167.844 3.75 2.135h.063V0h3.187zm-3.25 11.979c0-1.542-.771-2.396-2.021-2.396-1.271 0-2.063.854-2.063 2.396 0 1.52.792 2.375 2.063 2.375 1.25 0 2.021-.854 2.021-2.375zm12.771 1.771c-.917.417-1.813.625-2.771.625-1.542 0-2.25-.667-2.25-2.146V7.5h3.458V4.896H15.65V1.854h-3.25V7.5h-1.896v2.708h1.896v3.771c0 3.25 1.583 4.875 4.771 4.875 1.458 0 2.625-.333 3.479-.75V13.75z" />
          </svg>
        ),
      },
      {
        name: "Express",
        usedIn: "Microservices & Auth",
        svg: (
          <svg viewBox="0 0 24 24" className="w-6 h-6" fill="#111827">
            <path d="M24 10.3c-.3-.2-1.7-1-3.6-1-3.3 0-5.7 2-5.7 5.1 0 3.3 2.6 5.3 6 5.3 2.2 0 3.3-.8 3.3-.8l-.5-1.5c-.4.2-1.3.6-2.8.6-2.3 0-4.1-1.2-4.2-3.4h7.6c.1-.4.1-.7.1-1.1 0-1.8-.7-3.2-2.2-4.2zm-4.7 1.8c1.3 0 2.5.7 2.7 2.1h-5.4c.3-1.4 1.4-2.1 2.7-2.1zM6.6 9.4c-2.4 0-4.3 1.8-4.3 4.2 0 2.5 1.9 4.3 4.4 4.3 1.2 0 2.2-.4 2.8-.9l-.6-1.4c-.5.4-1.3.7-2.2.7-1.4 0-2.6-.9-2.6-2.6 0-1.7 1.2-2.6 2.6-2.6 1 0 1.7.3 2.2.8l.7-1.3c-.7-.7-1.8-1.2-3-1.2zm8.5 0c-.8 0-1.5.3-2 .9l-.2-.7H11v8.1h1.9v-4.4c0-1.5.8-2.3 2.1-2.3h.6V9.4h-.5zm-4.8 0h-2l-1.8 3-1.8-3H2.8l2.8 4.3-3 4.4h2.1l2-3.1 2 3.1h2.1L7.9 13.8l2.4-4.4z" />
          </svg>
        ),
      },
    ],
  },
  {
    title: "Database",
    iconColor: "text-[#0284C7]",
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4" />
      </svg>
    ),
    skills: [
      {
        name: "PostgreSQL",
        usedIn: "Claim Tracker DB",
        svg: (
          <svg viewBox="0 0 24 24" className="w-6 h-6" fill="#336791">
            <path d="M11.96 0c-.2 0-.41.02-.62.05C8.7.46 6.83 2.37 6.44 5.04c-.21 1.4.08 2.84.77 4.02L5.85 9.7a3.8 3.8 0 0 0-2.18 3.42v3.7c0 .87.48 1.66 1.24 2.05l2.42 1.24a5.1 5.1 0 0 0 4.54-.15l.6-.33c.48.58 1.18.94 1.95.97h.37c1.33-.08 2.45-.98 2.77-2.27.35.1.72.16 1.09.16.88 0 1.72-.34 2.36-.95.73-.7 1.14-1.67 1.14-2.68v-3.32c0-1.45-.72-2.8-1.92-3.61l-.81-.54c.26-.95.27-1.96.01-2.92C18.49 1.84 15.42 0 11.96 0zm.04 1.63c2.73 0 5.12 1.42 5.54 3.73.23.85.2 1.74-.08 2.58-.22.66-.6 1.25-1.12 1.69-.37-.73-.93-1.33-1.63-1.74l-.94-.56.45-1.01c.2-.44.22-.94.06-1.39a1.64 1.64 0 0 0-1.1-1.07c-.47-.13-.97-.05-1.38.22l-1.65 1.08c-.46.3-.77.78-.85 1.32-.08.54.08 1.09.46 1.48l.78.8-1.08.31c-.96.28-1.77.89-2.3 1.73-.55-.95-.77-2.06-.6-3.17.31-2.1 1.76-3.6 3.66-3.89.26-.04.53-.06.8-.06z" />
          </svg>
        ),
      },
      {
        name: "MongoDB",
        usedIn: "BSquare Orders",
        svg: (
          <svg viewBox="0 0 24 24" className="w-6 h-6" fill="#47A248">
            <path d="M17.193 9.555c-1.264-5.58-4.252-7.414-4.573-8.197C12.37.74 12.097 0 12.097 0s-.234.675-.457 1.3c-.504 1.411-2.656 4.237-4.048 7.625-1.736 4.225-.972 8.57.857 11.517 1.954 3.15 3.513 3.53 3.627 3.558.024.006.05.01.076.01.037 0 .073-.008.107-.023.232-.102 1.614-.82 3.528-3.65 1.93-2.85 2.657-6.93 1.406-10.782zM12.04 21.794c-.03-.024-1.282-.944-2.585-3.354-1.616-2.988-1.574-6.388-.344-9.35 1.157-2.784 2.809-5.18 3.236-6.425.04.148.093.31.155.49.43 1.246 1.83 4.298 2.05 7.63.242 3.682-1.05 7.744-2.512 11.009z" />
          </svg>
        ),
      },
      {
        name: "MySQL",
        usedIn: "Client Auth Systems",
        svg: (
          <svg viewBox="0 0 24 24" className="w-6 h-6" fill="#00758F">
            <path d="M18.825 10.665c-.29-.313-.674-.533-1.1-.63-.427-.096-.874-.067-1.282.083-.408.151-.762.42-1.017.77-.255.35-.395.772-.401 1.209.006.437.156.857.424 1.203.267.345.632.599 1.045.727.413.129.858.128 1.272-.002.414-.131.773-.383 1.026-.723.238-.323.364-.716.36-1.121a1.86 1.86 0 0 0-.327-1.516zm-6.14 1.44c-.209-.272-.505-.466-.838-.55a1.49 1.49 0 0 0-.987.053 1.5 1.5 0 0 0-.74.653c-.18.272-.258.598-.22.923.037.325.189.624.428.845.24.22.551.341.878.341.328 0 .639-.121.879-.341.24-.221.391-.52.428-.845a1.48 1.48 0 0 0-.22-.923l.392-.156zM12 2C6.486 2 2 6.486 2 12s4.486 10 10 10 10-4.486 10-10S17.514 2 12 2zm7.654 11.23c-.347.88-1.02 1.58-1.884 1.96-.864.38-1.84.4-2.724.06l-.28-.11-1.02.66c-.66.43-1.43.68-2.22.72-.79.04-1.58-.13-2.28-.5-.7-.37-1.27-.92-1.65-1.6a4.2 4.2 0 0 1-.48-2.31c.08-.8.39-1.56.89-2.18.5-.63 1.17-1.08 1.93-1.31.76-.23 1.57-.21 2.32.06.75.27 1.39.76 1.84 1.4l.65-.43.23.27c.5.58.82 1.3.93 2.06.11.76-.01 1.53-.35 2.22l.98-.39c.53-.21.95-.62 1.18-1.15.23-.53.23-1.13.01-1.66l.89-.35c.34.8.34 1.7.01 2.51z" />
          </svg>
        ),
      },
      {
        name: "Prisma",
        usedIn: "Type-safe ORM Layer",
        svg: (
          <svg viewBox="0 0 24 24" className="w-6 h-6" fill="#2D3748">
            <path d="M22.88 17.51L13.78 1.55c-.75-1.32-2.65-1.34-3.43-.03L1.16 15.65c-.8 1.34.14 3.06 1.7 3.09l16.89.32c1.58.03 2.52-1.74 1.7-3.09l1.43 1.54zm-11.83-12.8c.2-.35.7-.35.9 0l7.39 12.98c.19.34-.05.77-.45.76l-6.07-.12 1.63-2.91a.52.52 0 0 0-.91-.51l-1.63 2.9-2.7-.05 1.84-13.05z" />
          </svg>
        ),
      },
    ],
  },
  {
    title: "DevOps & Tools",
    iconColor: "text-[#4B5563]",
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 00-9.78 2.096A4.001 4.001 0 003 15z" />
      </svg>
    ),
    skills: [
      {
        name: "Docker",
        usedIn: "Microservice Containers",
        svg: (
          <svg viewBox="0 0 24 24" className="w-6 h-6" fill="#2496ED">
            <path d="M13.983 11.078h2.119a.186.186 0 00.186-.185V9.006a.186.186 0 00-.186-.186h-2.119a.185.185 0 00-.185.185v1.888c0 .102.083.185.185.185m-2.954-5.43h2.118a.186.186 0 00.186-.186V3.574a.186.186 0 00-.186-.185h-2.118a.185.185 0 00-.185.185v1.888c0 .102.082.185.185.186m0 2.714h2.118a.186.186 0 00.186-.185V6.29a.186.186 0 00-.186-.185h-2.118a.185.185 0 00-.185.185v1.887c0 .102.082.186.185.186m-2.93 0h2.12a.186.186 0 00.184-.185V6.29a.185.185 0 00-.185-.185H8.1a.185.185 0 00-.185.185v1.887c0 .102.083.186.185.186m-2.964 0h2.119a.186.186 0 00.185-.185V6.29a.185.185 0 00-.185-.185H5.136a.186.186 0 00-.186.185v1.887c0 .102.084.186.186.186m5.893 2.715h2.118a.186.186 0 00.186-.185V9.006a.186.186 0 00-.186-.186h-2.118a.185.185 0 00-.185.185v1.888c0 .102.082.185.185.185m-2.93 0h2.12a.185.185 0 00.184-.185V9.006a.185.185 0 00-.184-.186h-2.12a.185.185 0 00-.184.185v1.888c0 .102.083.185.185.185m-2.964 0h2.119a.185.185 0 00.185-.185V9.006a.185.185 0 00-.185-.186H5.136a.186.186 0 00-.186.185v1.888c0 .102.084.185.186.185m-2.928 0h2.119a.185.185 0 00.185-.185V9.006a.185.185 0 00-.185-.186H2.208a.186.186 0 00-.186.185v1.888c0 .102.084.185.186.185m21.731.598c-.31-.205-.98-.328-1.637-.123-.254.08-.475.21-.652.385-.436-.295-1.024-.46-1.67-.447-.282.006-.554.047-.807.12-.41-1.2-1.503-2.073-2.812-2.164a3.86 3.86 0 00-.472-.029H1.41a.83.83 0 00-.83.83v2.857c0 4.343 3.52 7.863 7.863 7.863h5.92c4.156 0 7.56-3.224 7.834-7.329.742-.375 1.16-.92 1.206-1.425.044-.482-.162-.976-.466-1.238" />
          </svg>
        ),
      },
      {
        name: "Git",
        usedIn: "CI/CD & Collaboration",
        svg: (
          <svg viewBox="0 0 24 24" className="w-6 h-6" fill="#F05032">
            <path d="M23.546 10.93L13.067.452a1.5 1.5 0 00-2.124 0L8.831 2.564l3.328 3.328a1.78 1.78 0 011.666.442c.677.677.72 1.745.13 2.472l3.208 3.208a1.764 1.764 0 011.503-.028c.957.404 1.393 1.505.989 2.462-.404.957-1.505 1.393-2.462.989-.838-.354-1.291-1.246-1.085-2.106l-2.996-2.996v5.864c.237.135.452.316.627.533.743.921.603 2.274-.318 3.017-.921.743-2.274.603-3.017-.318a2.386 2.386 0 01-.252-2.736l-2.614-2.615L.452 13.067a1.5 1.5 0 000 2.124l10.478 10.478a1.5 1.5 0 002.124 0l10.492-10.478a1.503 1.503 0 000-2.261z" />
          </svg>
        ),
      },
      {
        name: "Vercel",
        usedIn: "Edge Deployments",
        svg: (
          <svg viewBox="0 0 24 24" className="w-6 h-6" fill="#000000">
            <path d="M24 22.525H0l12-21.05 12 21.05z" />
          </svg>
        ),
      },
      {
        name: "Linux",
        usedIn: "Server Environments",
        svg: (
          <svg viewBox="0 0 24 24" className="w-6 h-6">
            <path fill="#2D3748" d="M12.002 0c-3.14 0-5.69 2.766-5.69 6.177 0 .584.075 1.15.22 1.685C5.074 8.784 4 10.474 4 12.438c0 1.905 1.015 3.553 2.44 4.507-.06.332-.094.673-.094 1.022 0 3.327 2.535 6.033 5.656 6.033s5.656-2.706 5.656-6.033c0-.349-.034-.69-.094-1.022 1.425-.954 2.44-2.602 2.44-4.507 0-1.964-1.074-3.654-2.532-4.576.145-.535.22-1.101.22-1.685 0-3.411-2.55-6.177-5.69-6.177z" />
            <ellipse cx="9.5" cy="5.8" rx="1.2" ry="1.6" fill="#FFFFFF" />
            <ellipse cx="14.5" cy="5.8" rx="1.2" ry="1.6" fill="#FFFFFF" />
            <circle cx="9.8" cy="5.8" r="0.7" fill="#111827" />
            <circle cx="14.2" cy="5.8" r="0.7" fill="#111827" />
            <path d="M12 7.2c-1.3 0-2.2.8-2.2 1.5s1 1.2 2.2 1.2 2.2-.5 2.2-1.2-1-1.5-2.2-1.5z" fill="#F59E0B" />
          </svg>
        ),
      },
    ],
  },
];

export default function SkillsSection() {
  return (
    <section id="skills" className="section pt-2 sm:pt-4 pb-12 sm:pb-14">
      <div className="container">
        {/* Section Header */}
        <div className="mb-8">
          <div className="section-kicker">
            <span className="w-4 h-0.5 bg-[#1B4D3E] dark:bg-[#34D399]" />
            Technical Skills
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#111827] dark:text-[#F0FDF4] mt-1.5">
            Tools and Technologies I Work With
          </h2>
          <p className="text-[#475569] dark:text-[#A7B9B0] text-sm mt-1">
            Proven stack deployed in production across client platforms and high-traffic web applications.
          </p>
        </div>

        {/* 4 Cards Grid - 2x2 grid inside each card for generous spacing and zero label collision */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 items-stretch">
          {skillCategories.map((cat) => (
            <div
              key={cat.title}
              className="card-white p-5 sm:p-6 flex flex-col justify-between h-full"
            >
              {/* Card Header */}
              <div className="flex items-center gap-2 mb-4 pb-3 border-b border-[#E5E7EB] dark:border-[#1F3F34]">
                <div className={`w-6 h-6 flex items-center justify-center ${cat.iconColor}`}>
                  {cat.icon}
                </div>
                <h3 className="font-bold text-sm text-[#111827] dark:text-[#F0FDF4]">{cat.title}</h3>
              </div>

              {/* 2x2 Grid: ample space for PostgreSQL, MongoDB, TypeScript, Tailwind without touching */}
              <div className="grid grid-cols-2 gap-3 sm:gap-3.5 items-start">
                {cat.skills.map((skill) => (
                  <div
                    key={skill.name}
                    className="group flex flex-col items-center p-2 rounded-xl border border-transparent hover:border-[#E2E8F0] dark:hover:border-[#1F3F34] hover:bg-[#F8FAFC]/80 dark:hover:bg-[#0E241D]/60 transition-all cursor-default"
                    title={`Used in: ${skill.usedIn}`}
                  >
                    {/* Fixed 48x48 px tile */}
                    <div className="w-12 h-12 rounded-xl bg-[#F8FAFC] dark:bg-[#0B1E17] border border-[#E2E8F0] dark:border-[#1F3F34] flex items-center justify-center p-2.5 shadow-2xs group-hover:border-[#CBD5E1] dark:group-hover:border-[#34D399]/40 group-hover:bg-white dark:group-hover:bg-[#133025] group-hover:shadow-xs transition-all">
                      {skill.svg}
                    </div>
                    {/* Centered label with ample width in 2-col layout */}
                    <span className="text-[11.5px] font-bold text-[#111827] dark:text-[#F0FDF4] text-center whitespace-nowrap block mt-2">
                      {skill.name}
                    </span>
                    {/* Production Project connection note */}
                    <span className="text-[10px] text-[#475569] dark:text-[#A7B9B0] text-center leading-tight mt-0.5 max-w-[100px] truncate" title={skill.usedIn}>
                      {skill.usedIn}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
