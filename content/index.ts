import type { Locale } from "@/lib/preferences";
import { ar } from "./ar";
import { experience } from "./experience";
import { navItems, type NavItem } from "./navigation";
import { profile } from "./profile";
import { categoryLabels, projects } from "./projects";
import { site } from "./site";
import { stack } from "./stack";
import type {
  ContentTranslation,
  ExperienceEntry,
  Profile,
  Project,
  ProjectCategory,
  SiteConfig,
  StackGroup,
} from "./types";

export type LocalizedExperience = ExperienceEntry & {
  /** True for an ongoing role (English `end` is "Present"). */
  current: boolean;
};

export type Content = {
  site: SiteConfig;
  profile: Profile;
  experience: LocalizedExperience[];
  projects: Project[];
  categoryLabels: Record<ProjectCategory, string>;
  stack: StackGroup[];
  navItems: NavItem[];
};

/** Prefer the translation, but never let an empty string blank out content. */
const pick = <T,>(translated: T | undefined, fallback: T): T =>
  translated === undefined || translated === "" ? fallback : translated;

function localize(t: ContentTranslation): Content {
  const s = t.site ?? {};
  const p = t.profile ?? {};

  return {
    site: {
      ...site,
      name: pick(s.name, site.name),
      role: pick(s.role, site.role),
      focusAreas: pick(s.focusAreas, site.focusAreas),
      greeting: pick(s.greeting, site.greeting),
      intro: pick(s.intro, site.intro),
      location: pick(s.location, site.location),
      availability: pick(s.availability, site.availability),
      description: pick(s.description, site.description),
      guarantee: { ...site.guarantee, ...s.guarantee },
    },
    profile: {
      ...profile,
      education: profile.education.map((e, i) => ({ ...e, ...p.education?.[i] })),
      certifications: profile.certifications.map((c, i) => ({ ...c, ...p.certifications?.[i] })),
    },
    experience: experience.map((job, i) => {
      const current = isCurrent(job);
      const tr = t.experience?.[i] ?? {};
      return {
        ...job,
        ...tr,
        end: current ? pick(t.present, job.end) : pick(tr.end, job.end),
        current,
      };
    }),
    projects: projects.map((project) => ({ ...project, ...t.projects?.[project.slug] })),
    categoryLabels: { ...categoryLabels, ...t.categoryLabels },
    stack: stack.map((group) => ({ ...group, title: pick(t.stack?.[group.id], group.title) })),
    navItems: navItems.map((item) => ({ ...item, label: pick(t.nav?.[item.id], item.label) })),
  };
}

const isCurrent = (job: ExperienceEntry) => job.end.trim().toLowerCase() === "present";

const english: Content = {
  site,
  profile,
  experience: experience.map((job) => ({ ...job, current: isCurrent(job) })),
  projects,
  categoryLabels,
  stack,
  navItems,
};

const arabic = localize(ar);

/** All portfolio content in the requested language (built once per locale). */
export function getContent(locale: Locale): Content {
  return locale === "ar" ? arabic : english;
}
