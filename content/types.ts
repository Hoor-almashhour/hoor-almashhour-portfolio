/**
 * Content model for the portfolio.
 *
 * Everything personal lives in /content. Components only render data —
 * edit these files, never the components, to change what the site says.
 *
 * Conventions
 * - `sample: true` marks placeholder entries. They render with a visible
 *   "SAMPLE" badge so nothing fake is presented as real.
 * - Optional links that are empty are simply not rendered, so the site
 *   never ships a dead or fake link.
 * - English lives in the content files; Arabic translations live in
 *   content/ar.ts and fall back to English for anything left out.
 */

export type SocialLinks = {
  /** Full URLs. Empty strings are hidden. */
  facebook: string;
  x: string;
  instagram: string;
};

export type SiteConfig = {
  /** Show the "template mode" notice until placeholders are replaced. */
  templateMode: boolean;
  name: string;
  /** Short mark used in the logo, e.g. "HA". */
  initials: string;
  role: string;
  /** Rotating phrases typed under the role in the hero. */
  focusAreas: string[];
  /** Short greeting line shown above the hero intro. */
  greeting: string;
  intro: string;
  location: string;
  availability: string;
  /** Path under /public, e.g. "/profile.webp". `null` shows the placeholder frame. */
  portrait: string | null;
  /** Absolute production URL — prefer setting NEXT_PUBLIC_SITE_URL. */
  url: string;
  description: string;
  keywords: string[];
  contact: {
    email: string;
    /** International format, e.g. "+905069727741". Empty hides it. */
    phone: string;
    /** Full URL, e.g. https://github.com/username */
    github: string;
    /** Full URL, e.g. https://www.linkedin.com/in/username */
    linkedin: string;
    /** International format digits only, e.g. "15551234567". Empty hides it. */
    whatsapp: string;
  };
  socials: SocialLinks;
  /** CV link: a path under /public or an external URL. Empty hides the button. */
  resume: string;
  /** Freelance guarantee shown next to the contact form. */
  guarantee: {
    title: string;
    body: string;
    emphasis: string;
  };
};

export type Education = {
  /** "degree" for academic studies, "training" for courses and bootcamps. */
  kind: "degree" | "training";
  degree: string;
  institution: string;
  period?: string;
  details?: string[];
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
  /** One or two sentences, shown on the card. */
  description: string;
  /** Full write-up, shown in the project details dialog. */
  longDescription: string;
  /** Key features, shown in the project details dialog. */
  features: string[];
  category: ProjectCategory;
  tech: string[];
  /** Highlighted in the Featured Projects section. */
  featured?: boolean;
  /** Card screenshot path under /public, e.g. "/projects/my-app.webp". */
  image?: string;
  /** Optional full-page screenshot, shown scrollable in the details dialog. */
  screenshot?: string;
  /** Repository URL. Empty hides the button. */
  github?: string;
  /** Live deployment URL. Empty hides the button. */
  live?: string;
  /** Release date, ISO format (YYYY-MM-DD). */
  date?: string;
  /** Kind of work, e.g. "Client website" or "Training project". */
  kind?: string;
  sample?: boolean;
};

export type StackItem = {
  name: string;
  /** 2–3 character glyph shown in the chip when there is no logo. */
  glyph: string;
};

export type StackGroup = {
  id: string;
  title: string;
  path: string;
  items: StackItem[];
};

/* ──────────────────────────────────────────────────────────────
   Translations (see content/ar.ts)
   ────────────────────────────────────────────────────────────── */

type Translatable<T, K extends keyof T> = Partial<Pick<T, K>>;

/**
 * Translatable text for a second language. Everything is optional and falls
 * back to the English content; structural data (links, images, numbers, tech
 * names, code) is always shared.
 */
export type ContentTranslation = {
  site?: Translatable<
    SiteConfig,
    "name" | "role" | "focusAreas" | "greeting" | "intro" | "location" | "availability" | "description" | "guarantee"
  >;
  profile?: {
    education?: Array<Translatable<Education, "degree" | "institution" | "period" | "details">>;
    certifications?: Array<Translatable<Certification, "name" | "issuer" | "year">>;
  };
  experience?: Array<
    Translatable<ExperienceEntry, "role" | "company" | "start" | "end" | "type" | "location" | "summary" | "highlights">
  >;
  /** Label used instead of "Present" for current roles. */
  present?: string;
  /** Keyed by project `slug`. */
  projects?: Record<string, Translatable<Project, "name" | "description" | "longDescription" | "features" | "kind">>;
  categoryLabels?: Partial<Record<ProjectCategory, string>>;
  /** Stack group titles keyed by group `id`. */
  stack?: Record<string, string>;
  /** Navigation labels keyed by section id. */
  nav?: Record<string, string>;
};
export type IntroScreenProps = {
  /** Overrides the localized title. */
  title?: string;
  /** Overrides the localized subtitle. */
  subtitle?: string;
  /** How long the intro stays before revealing the site. */
  durationMs?: number;
};
