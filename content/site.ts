import type { SiteConfig } from "./types";

/**
 * Identity, contact details and links.
 * Sources: previous portfolio (hooralmashhour-portfolio.vercel.app) and the
 * GitHub profile (github.com/Hoor-almashhour).
 */
export const site: SiteConfig = {
  templateMode: false,

  name: "Hoor Almashhour",
  initials: "HA",
  role: "Full-Stack Web Developer",
  focusAreas: [
    "React 19 · Next.js 16 · TypeScript",
    "Frontend-focused full-stack developer",
    "Responsive, user-friendly interfaces",
    "Building ideas into digital experiences",
  ],
  greeting: "Hey! I'm",
  intro:
    "I craft responsive websites where technology meets creativity — building exceptional digital experiences with modern frontend frameworks, and connecting them to the backend services that power them.",
  location: "Istanbul, Turkey",
  availability: "Available for freelance projects",
  portrait: "/profile.webp",

  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  description:
    "Portfolio of Hoor Almashhour — Full-Stack Web Developer and Information Technology Engineering graduate building modern, responsive web applications with React, Next.js, TypeScript and Supabase.",
  keywords: [
    "Hoor Almashhour",
    "Full-Stack Web Developer",
    "Frontend Developer",
    "React",
    "Next.js",
    "TypeScript",
    "Tailwind CSS",
    "Supabase",
    "Node.js",
    "Istanbul",
    "Portfolio",
  ],

  contact: {
    email: "houralmashhour@gmail.com",
    phone: "+905069727741",
    github: "https://github.com/Hoor-almashhour",
    linkedin: "https://www.linkedin.com/in/hoor-almashhour",
    whatsapp: "",
  },

  socials: {
    facebook: "https://www.facebook.com/hour.almashhour",
    x: "https://x.com/almashhourHour2",
    instagram: "https://www.instagram.com/hoor.almashhour/",
  },

  resume: "https://drive.google.com/file/d/1leLAEThUCrSv2wsn8a3WmewXzpPCnmoz/view?usp=drivesdk",

  guarantee: {
    title: "Try me out, risk free!",
    body: "If you're not happy with the design after the first draft, I'll refund your deposit,",
    emphasis: "no questions asked.",
  },
};
