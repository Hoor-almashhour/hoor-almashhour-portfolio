import type { SiteConfig } from "./types";

/**
 * ✏️  EDIT ME — your identity and links.
 * Every value below is a placeholder. Replace them, then set
 * `templateMode: false` to remove the template notice.
 */
export const site: SiteConfig = {
  templateMode: true,

  name: "Your Name",
  initials: "YN",
  role: "Full Stack Developer",
  focusAreas: [
    "Next.js & React interfaces",
    "REST APIs & server logic",
    "PostgreSQL data models",
    "Secure authentication flows",
  ],
  intro:
    "I design and build complete web products — from accessible, animated interfaces to the APIs, databases and security that power them. Replace this line with your own introduction.",
  location: "Your City",
  availability: "Open to opportunities",
  portrait: null,

  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  description:
    "Portfolio of a full stack developer building fast, accessible web applications with Next.js, TypeScript, Node.js and PostgreSQL.",
  keywords: [
    "Full Stack Developer",
    "Next.js",
    "React",
    "TypeScript",
    "Node.js",
    "PostgreSQL",
    "Supabase",
    "Portfolio",
  ],

  contact: {
    email: "",
    github: "",
    linkedin: "",
    whatsapp: "",
  },

  resume: "",

  stats: [
    { label: "Years of experience", value: null, suffix: "+" },
    { label: "Projects shipped", value: null, suffix: "+" },
    { label: "APIs built", value: null, suffix: "+" },
    { label: "Happy clients", value: null, suffix: "+" },
  ],
};
