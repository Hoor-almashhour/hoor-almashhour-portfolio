export type NavItem = {
  id: string;
  label: string;
  /** Other section ids that should highlight this nav item. */
  alsoActiveFor?: string[];
};

export const navItems: NavItem[] = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "stack", label: "Stack", alsoActiveFor: ["backend"] },
  { id: "contact", label: "Contact" },
];
