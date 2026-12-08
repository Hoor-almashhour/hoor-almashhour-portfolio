import type { ExperienceEntry } from "./types";

/**
 * ✏️  EDIT ME — work history, newest first.
 * These are clearly-marked placeholders, NOT real employment history.
 */
export const experience: ExperienceEntry[] = [
  {
    role: "[Your current role]",
    company: "[Company]",
    start: "[Month Year]",
    end: "Present",
    type: "[Full-time / Contract / Freelance]",
    location: "[City / Remote]",
    summary:
      "Describe the product or team, your responsibilities, and the scope of what you own.",
    highlights: [
      "A measurable result you delivered (e.g. reduced load time by X%).",
      "A system, feature or API you designed and shipped.",
    ],
    tech: ["Next.js", "TypeScript", "PostgreSQL"],
    sample: true,
  },
  {
    role: "[Previous role]",
    company: "[Company]",
    start: "[Month Year]",
    end: "[Month Year]",
    type: "[Full-time / Contract / Freelance]",
    location: "[City / Remote]",
    summary:
      "Summarise the role in one or two sentences — what the team built and where you fit in.",
    highlights: [
      "A collaboration or leadership example.",
      "A technical challenge you solved.",
    ],
    tech: ["React", "Node.js", "REST APIs"],
    sample: true,
  },
  {
    role: "[Earlier role / Internship]",
    company: "[Company]",
    start: "[Month Year]",
    end: "[Month Year]",
    type: "[Internship / Part-time]",
    location: "[City / Remote]",
    summary:
      "Early-career experience, freelance work or significant open-source contributions also fit here.",
    highlights: ["What you learned or contributed."],
    tech: ["JavaScript", "HTML", "CSS"],
    sample: true,
  },
];
