// ─────────────────────────────────────────────────────────────
//  Edit this file to make the portfolio yours.
//  Everything on the page is driven from here.
// ─────────────────────────────────────────────────────────────

type Project = {
  name: string;
  description: string;
  tags: string[];
  href?: string; // leave out to render a non-clickable card
};

export const profile = {
  name: "Afaq Ahmed",
  role: "Full Stack Developer",
  location: "Islamabad, Pakistan",
  year: 2026, // footer copyright year
  tagline:
    "I build scalable web and mobile products end to end, from polished React interfaces to fast Node and NestJS backends.",
  about: [
    "I'm a full stack developer with 3+ years of experience shipping production apps with Next.js, React Native and NestJS. I've built microservices, real-time chat features, AI-powered tools and data-heavy dashboards for teams across several industries.",
    "I care about performance and the details users feel: I've cut API latency in half, trimmed bundle sizes and made real-time features snappier. Outside work, I build small experiments like the games further down this page.",
  ],
  email: "afaqahmmd@gmail.com",
  resumeUrl: "", // e.g. "/resume.pdf" after adding the file to public/ (button hidden while empty)
  socials: [
    { label: "GitHub", href: "https://github.com/afaqahmmd" }, // TODO: add your GitHub URL
    { label: "LinkedIn", href: "https://linkedin.com/in/afaaaq85" }, // TODO: add your LinkedIn URL
  ],
  skills: [
    "TypeScript",
    "React",
    "Next.js",
    "React Native",
    "Node.js",
    "NestJS",
    "Express",
    "PostgreSQL",
    "MongoDB",
    "Tailwind CSS",
    "Redux / Zustand",
    "React Query",
    "Docker",
    "AWS",
  ],
  education: {
    degree: "BS Computer Science",
    school: "Air University, Islamabad",
    period: "2019 — 2023",
  },
  experience: [
    {
      period: "2025 — Now",
      title: "Full Stack Developer",
      company: "CortechSols",
      summary:
        "Building production web apps across the full stack with Next.js, Tailwind CSS and NestJS.",
      highlights: [
        "Designed a microservices architecture with REST APIs, automated email alert cron jobs and Dockerized environments.",
        "Built real-time features for a Shopify support chatbot with React and WebSockets, cutting response latency by 30%.",
        "Improved an LLM-powered Node.js scraper with session history and prompt optimization, raising reliability by ~25%.",
      ],
    },
    {
      period: "2024 — 2025",
      title: "Software Engineer",
      company: "Codrivity",
      summary:
        "Shipped web and mobile products with React, Next.js, React Native and Node.js.",
      highlights: [
        "Cut NestJS API latency from ~15ms to ~7ms and sped up MongoDB / PostgreSQL queries by 7%.",
        "Built the OnboardIQ web app UI and the Kitab React Native app that teaches children Quran and lessons.",
        "Built REST services in Node.js and Express with Socket.io for live notifications.",
      ],
    },
    {
      period: "2023 — 2024",
      title: "Software Engineer (Contract)",
      company: "Anno Technologies",
      summary:
        "Focused on front-end performance and maintainability for Next.js and TypeScript projects.",
      highlights: [
        "Reduced bundle size by 10% and improved time-to-interactive by 8% with tree-shaking and lazy loading.",
        "Migrated a Next.js codebase to Redux Toolkit for cleaner, more maintainable state.",
        "Built a Slack attendance bot with Google Sheets integration, deployed on AWS EC2 behind Nginx and PM2.",
      ],
    },
  ],
  projects: [
    {
      name: "Gaith Marketing Tool",
      description:
        "A marketing platform with campaign and employee management, an AI support chatbot and analytics dashboards. I designed the front-end and back-end architecture for long-term scale.",
      tags: ["Next.js", "NestJS", "TypeScript", "Sockets"],
    },
    {
      name: "Voxinsight",
      description:
        "A SaaS app that transcribes and analyzes customer-agent conversations across audio and chat, with multi-format uploads and dynamic reporting dashboards.",
      tags: ["React", "JavaScript", "Bootstrap"],
    },
    {
      name: "Kitab App",
      description:
        "An educational mobile app teaching Arabic fundamentals through a gamified experience, with tutor feedback built in for learners of all ages.",
      tags: ["React Native", "TypeScript", "Expo"],
    },
    {
      name: "Circle K Dashboard",
      description:
        "A central dashboard tracking operational data across fuel stations and pipelines, with Google Maps for real-time asset locations.",
      tags: ["Next.js", "NestJS", "PostgreSQL", "Google Maps"],
    },
  ] as Project[],
};

export type Profile = typeof profile;
