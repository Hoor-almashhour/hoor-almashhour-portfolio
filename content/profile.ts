import type { Profile } from "./types";

/** ✏️  EDIT ME — biography, expertise, education and certifications. */
export const profile: Profile = {
  bio: [
    "This is a placeholder biography. Use it to describe who you are as a developer: the kind of products you enjoy building, how you approach problems, and what you care about in your work.",
    "A good second paragraph covers how you work across the stack — designing interfaces, shaping APIs and data models, and shipping reliable software to production.",
  ],

  frontend: {
    title: "Frontend",
    summary:
      "Responsive, accessible interfaces with considered motion and fast load times.",
    skills: [
      "Next.js App Router",
      "React & TypeScript",
      "Tailwind CSS",
      "Framer Motion",
      "Accessibility (WCAG)",
      "Performance tuning",
    ],
  },

  backend: {
    title: "Backend",
    summary:
      "Typed APIs, relational data models and secure server-side logic.",
    skills: [
      "REST API design",
      "Node.js & Route Handlers",
      "PostgreSQL & Supabase",
      "Auth & Row Level Security",
      "Input validation",
      "Third-party integrations",
    ],
  },

  education: [
    {
      degree: "[Degree / Program]",
      institution: "[Institution name]",
      period: "[Start] — [End]",
      sample: true,
    },
  ],

  certifications: [
    {
      name: "[Certification name]",
      issuer: "[Issuer]",
      year: "[Year]",
      url: "",
      sample: true,
    },
    {
      name: "[Certification name]",
      issuer: "[Issuer]",
      year: "[Year]",
      url: "",
      sample: true,
    },
  ],
};
