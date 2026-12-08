import type { Project, ProjectCategory } from "./types";

export const categoryLabels: Record<ProjectCategory, string> = {
  frontend: "Frontend",
  backend: "Backend",
  fullstack: "Full Stack",
};

/**
 * ✏️  EDIT ME — your projects.
 * Placeholders have no links (so nothing is broken or fake) and render
 * a generated preview until you add a real screenshot under /public/projects.
 */
export const projects: Project[] = [
  {
    slug: "sample-saas-dashboard",
    name: "[Full Stack Project]",
    description:
      "Placeholder — e.g. a multi-tenant dashboard with authentication, role-based access and real-time data.",
    category: "fullstack",
    tech: ["Next.js", "TypeScript", "Supabase", "PostgreSQL", "Tailwind CSS"],
    sample: true,
  },
  {
    slug: "sample-rest-api",
    name: "[Backend API Project]",
    description:
      "Placeholder — e.g. a documented REST API with JWT auth, rate limiting, validation and automated tests.",
    category: "backend",
    tech: ["Node.js", "Express", "PostgreSQL", "Zod", "Docker"],
    sample: true,
  },
  {
    slug: "sample-landing-experience",
    name: "[Frontend Project]",
    description:
      "Placeholder — e.g. an animated, accessible marketing site with a 95+ Lighthouse score.",
    category: "frontend",
    tech: ["React", "Tailwind CSS", "Framer Motion"],
    sample: true,
  },
  {
    slug: "sample-commerce",
    name: "[Full Stack Project]",
    description:
      "Placeholder — e.g. an e-commerce store with cart, checkout integration and an admin panel.",
    category: "fullstack",
    tech: ["Next.js", "Node.js", "PostgreSQL", "Stripe API"],
    sample: true,
  },
  {
    slug: "sample-auth-service",
    name: "[Backend Service]",
    description:
      "Placeholder — e.g. an authentication service with OAuth providers, sessions and audit logging.",
    category: "backend",
    tech: ["TypeScript", "Supabase Auth", "PostgreSQL", "RLS"],
    sample: true,
  },
  {
    slug: "sample-component-library",
    name: "[Frontend Project]",
    description:
      "Placeholder — e.g. a typed, themeable component library with documentation and keyboard support.",
    category: "frontend",
    tech: ["React", "TypeScript", "Storybook"],
    sample: true,
  },
];
