import type { StackGroup } from "./types";

/**
 * Technologies I actually use — taken from the GitHub profile README's
 * "Tech Stack" and from the dependencies of my repositories.
 * `glyph` is the short code shown when a technology has no logo.
 */
export const stack: StackGroup[] = [
  {
    id: "frontend",
    title: "Frontend",
    path: "stack.frontend",
    items: [
      { name: "HTML5", glyph: "H5" },
      { name: "CSS3", glyph: "C3" },
      { name: "JavaScript", glyph: "Js" },
      { name: "TypeScript", glyph: "Ts" },
      { name: "React", glyph: "Re" },
      { name: "Next.js", glyph: "Nx" },
    ],
  },
  {
    id: "ui",
    title: "UI & State",
    path: "stack.ui",
    items: [
      { name: "Tailwind CSS", glyph: "Tw" },
      { name: "Bootstrap", glyph: "Bs" },
      { name: "Framer Motion", glyph: "Fm" },
      { name: "Redux", glyph: "Rx" },
      { name: "React Router", glyph: "Rr" },
      { name: "React Hooks", glyph: "Hk" },
      { name: "Zod", glyph: "Zd" },
    ],
  },
  {
    id: "backend",
    title: "Backend & Databases",
    path: "stack.backend",
    items: [
      { name: "Node.js", glyph: "No" },
      { name: "Express", glyph: "Ex" },
      { name: "PostgreSQL", glyph: "Pg" },
      { name: "Prisma", glyph: "Pr" },
      { name: "Supabase", glyph: "Sb" },
      { name: "REST APIs", glyph: "Ap" },
      { name: "Axios", glyph: "Ax" },
      { name: "WebSockets", glyph: "Ws" },
    ],
  },
  {
    id: "tools",
    title: "Tools & CMS",
    path: "stack.tools",
    items: [
      { name: "Git", glyph: "Gt" },
      { name: "GitHub", glyph: "Gh" },
      { name: "Figma", glyph: "Fg" },
      { name: "Vercel", glyph: "Vc" },
      { name: "WordPress", glyph: "Wp" },
      { name: "PHP", glyph: "Php" },
      { name: "AI Dev Tools", glyph: "AI" },
    ],
  },
];
