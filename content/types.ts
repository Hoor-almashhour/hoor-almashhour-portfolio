/**
 * Content model for the portfolio.
 *
 * Everything personal lives in /content. Components only render data —
 * edit these files, never the components, to make the site yours.
 *
 * Conventions
 * - `sample: true` marks placeholder entries. They render with a visible
 *   "SAMPLE" badge so nothing fake is presented as real. Remove the flag
 *   (or the entry) once you replace it with real information.
 * - Optional links that are empty are simply not rendered, so the site
 *   never ships a dead or fake link.
 */

export type Stat = {
  label: string;
  /** `null` renders as "--" (not set) — never invent a number. */
  value: number | null;
  suffix?: string;
};

export type SiteConfig = {
  /** Show the "template mode" notice until placeholders are replaced. */
  templateMode: boolean;
  name: string;
  /** Short mark used in the logo, e.g. "JD". */
  initials: string;
  role: string;
  /** Rotating phrases typed under the role in the hero. */
  focusAreas: string[];
  intro: string;
  location: string;
  availability: string;
  /** Path under /public, e.g. "/profile.jpg". `null` shows the placeholder frame. */
  portrait: string | null;
  /** Absolute production URL — prefer setting NEXT_PUBLIC_SITE_URL. */
  url: string;
  description: string;
  keywords: string[];
  contact: {
    email: string;
    /** Full URL, e.g. https://github.com/username */
    github: string;
    /** Full URL, e.g. https://www.linkedin.com/in/username */
    linkedin: string;
    /** International format digits only, e.g. "15551234567" */
    whatsapp: string;
  };
  /** Path under /public to a CV PDF. Empty hides the button. */
  resume: string;
  stats: Stat[];
};

export type ExpertiseArea = {
  title: string;
  summary: string;
  skills: string[];
};

export type Education = {
  degree: string;
  institution: string;
  period: string;
  sample?: boolean;
};

export type Certification = {
  name: string;
  issuer: string;
  year: string;
  /** Credential verification URL. Empty hides the link. */
  url?: string;
  sample?: boolean;
};

export type Profile = {
  bio: string[];
  frontend: ExpertiseArea;
  backend: ExpertiseArea;
  education: Education[];
  certifications: Certification[];
};

export type ExperienceEntry = {
  role: string;
  company: string;
  /** Optional company website. */
  companyUrl?: string;
  start: string;
  /** Use "Present" for a current role. */
  end: string;
  type: string;
  location: string;
  summary: string;
  highlights: string[];
  tech: string[];
  sample?: boolean;
};

export type ProjectCategory = "frontend" | "backend" | "fullstack";

export type Project = {
  slug: string;
  name: string;
  description: string;
  category: ProjectCategory;
  tech: string[];
  /** Screenshot path under /public, e.g. "/projects/my-app.png". */
  image?: string;
  /** Repository URL. Empty hides the button. */
  github?: string;
  /** Live deployment URL. Empty hides the button. */
  live?: string;
  year?: string;
  sample?: boolean;
};

export type StackItem = {
  name: string;
  /** 2–3 character glyph shown in the chip. */
  glyph: string;
};

export type StackGroup = {
  id: string;
  title: string;
  path: string;
  items: StackItem[];
};

export type Capability = {
  id: string;
  title: string;
  label: string;
  summary: string;
  points: string[];
  snippet: {
    filename: string;
    code: string;
  };
};
