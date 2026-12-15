import type { ExperienceEntry } from "./types";

/**
 * Work history, newest first.
 * Sources: previous portfolio "Education & Experience" section and the
 * "Professional Experience" / "Education & Training" parts of the GitHub
 * profile README.
 */
export const experience: ExperienceEntry[] = [
  {
    role: "Freelance Web Developer",
    company: "Self-employed",
    start: "Feb 2024",
    end: "Present",
    type: "Freelance",
    location: "Istanbul, Turkey",
    summary:
      "Designing and developing responsive websites and web applications for clients — from the first draft of the design to deployment.",
    highlights: [
      "Designed and developed responsive websites and web applications.",
      "Built frontend applications using React.js and Next.js.",
      "Developed multiple websites using HTML, CSS, JavaScript and React.",
      "Developed WordPress and custom web projects.",
      "Integrated APIs and connected frontend applications with backend services, including Supabase.",
      "Focused on UI/UX, performance optimization, SEO and deployment.",
    ],
    tech: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Supabase", "WordPress", "REST APIs"],
  },
  {
    role: "Frontend Intern · UI Developer Intern",
    company: "Vica Web Solutions",
    start: "Aug 2024",
    end: "Jan 2025",
    type: "Internship & training",
    location: "",
    summary:
      "Practical front-end design and development program (75 hours) working on real-world projects.",
    highlights: [
      "Frontend Intern: worked on real-world projects using React and API integration.",
      "UI Developer Intern: converted Figma designs into fully functional and responsive interfaces.",
      "Built the Blogs, Dashboard and Manage Posts projects.",
    ],
    tech: ["React", "JavaScript", "REST APIs", "Figma", "HTML5", "CSS3"],
  },
];
