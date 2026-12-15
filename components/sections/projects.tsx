"use client";

import { ArrowDown } from "lucide-react";
import { useState } from "react";
import { FeaturedProject } from "@/components/projects/featured-project";
import { ProjectDialog } from "@/components/projects/project-dialog";
import { ButtonLink } from "@/components/ui/button-link";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { messages } from "@/lib/i18n/messages";
import { useI18n } from "@/lib/i18n/use-i18n";

/** Featured projects: large showcase rows, each opening the full details dialog. */
export function Projects() {
  const { t, content } = useI18n();
  const { projects, categoryLabels } = content;
  const copy = t.sections.projects;
  const featured = projects.filter((p) => p.featured);
  const [openSlug, setOpenSlug] = useState<string | null>(null);
  const open = projects.find((p) => p.slug === openSlug) ?? null;

  return (
    <Section
      id="projects"
      index={4}
      kicker={copy.kicker}
      title={copy.title}
      code={messages.en.sections.projects.title}
      description={copy.description}
    >
      <ol className="space-y-20 sm:space-y-28">
        {featured.map((project, i) => (
          <li key={project.slug}>
            <Reveal>
              <FeaturedProject
                project={project}
                index={i}
                categoryLabel={categoryLabels[project.category]}
                onOpen={(p) => setOpenSlug(p.slug)}
              />
            </Reveal>
          </li>
        ))}
      </ol>

      <Reveal className="mt-20 flex justify-center">
        <ButtonLink href="#all-projects" variant="secondary">
          {t.projects.browseAll}
          <ArrowDown size={15} aria-hidden className="transition-transform group-hover:translate-y-0.5" />
        </ButtonLink>
      </Reveal>

      <ProjectDialog
        project={open}
        categoryLabel={open ? categoryLabels[open.category] : ""}
        onClose={() => setOpenSlug(null)}
      />
    </Section>
  );
}
