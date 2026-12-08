import type { StackGroup } from "./types";

/**
 * ✏️  EDIT ME — list only technologies you actually use.
 * `glyph` is the short code displayed inside each chip.
 */
export const stack: StackGroup[] = [
  {
    id: "frontend",
    title: "Frontend",
    path: "stack.frontend",
    items: [
      { name: "Next.js", glyph: "Nx" },
      { name: "React", glyph: "Re" },
      { name: "Tailwind CSS", glyph: "Tw" },
      { name: "Framer Motion", glyph: "Fm" },
      { name: "HTML5", glyph: "H5" },
      { name: "CSS3", glyph: "C3" },
    ],
  },
  {
    id: "backend",
    title: "Backend",
    path: "stack.backend",
    items: [
      { name: "Node.js", glyph: "No" },
      { name: "Express", glyph: "Ex" },
      { name: "Route Handlers", glyph: "Rh" },
      { name: "REST APIs", glyph: "Ap" },
      { name: "Supabase", glyph: "Sb" },
      { name: "Zod", glyph: "Zd" },
    ],
  },
  {
    id: "databases",
    title: "Databases",
    path: "stack.databases",
    items: [
      { name: "PostgreSQL", glyph: "Pg" },
      { name: "MySQL", glyph: "My" },
      { name: "MongoDB", glyph: "Mg" },
      { name: "Redis", glyph: "Rd" },
    ],
  },
  {
    id: "languages",
    title: "Languages",
    path: "stack.languages",
    items: [
      { name: "TypeScript", glyph: "Ts" },
      { name: "JavaScript", glyph: "Js" },
      { name: "SQL", glyph: "Sq" },
      { name: "Python", glyph: "Py" },
    ],
  },
  {
    id: "tools",
    title: "Tools",
    path: "stack.tools",
    items: [
      { name: "Git", glyph: "Gt" },
      { name: "GitHub", glyph: "Gh" },
      { name: "Docker", glyph: "Dk" },
      { name: "VS Code", glyph: "Vs" },
      { name: "Postman", glyph: "Pm" },
      { name: "Vercel", glyph: "Vc" },
      { name: "Figma", glyph: "Fg" },
    ],
  },
];
