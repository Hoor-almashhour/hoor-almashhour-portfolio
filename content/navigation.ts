export type NavItem = {
  id: string;
  label: string;
  /** Other section ids that should highlight this nav item. */
  alsoActiveFor?: string[];
};

export const navItems: NavItem[] = [
  { id: "home", label: "Home" },
  { id: "education", label: "Education" },
  { id: "experience", label: "Experience" },
  { id: "stack", label: "Skills" },
  { id: "projects", label: "Projects", alsoActiveFor: ["all-projects"] },
  { id: "contact", label: "Contact" },
];
