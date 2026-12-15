import type { Profile } from "./types";

/**
 * Education and training.
 * Sources: previous portfolio "About Me" and "Education & Experience"
 * sections, and the GitHub profile README.
 */
export const profile: Profile = {
  education: [
    {
      kind: "degree",
      degree: "Bachelor's Degree in Information Technology Engineering",
      institution: "Aljazeera Private University",
    },
    {
      kind: "training",
      degree: "Full-Stack Development Training",
      institution: "Vica Web Solutions",
      details: [
        "Completed 155 hours of intensive hands-on Full-Stack Development training.",
         "Developed responsive web applications using React, TypeScript, Node.js, and modern web technologies",
        "Gained practical experience in Front-End and Back-End development, REST APIs, database integration, and application architecture.",
        "Built practical projects including Blogs, Dashboard, and Manage Posts.",
      ],
    },
  ],

  certifications: [],
};
