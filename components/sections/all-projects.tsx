"use client";

import { ProjectGrid } from "@/components/projects/project-grid";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { messages } from "@/lib/i18n/messages";
import { useI18n } from "@/lib/i18n/use-i18n";

/** Every project, filterable by layer, each with an expandable details dialog. */
export function AllProjects() {
  const { t, content } = useI18n();
  const copy = t.sections.allProjects;

  return (
    <Section
      id="all-projects"
      index={5}
      kicker={copy.kicker}
      title={copy.title}
      code={messages.en.sections.allProjects.title}
      description={copy.description}
      className="pt-8 sm:pt-12"
    >
      <Reveal>
        <ProjectGrid projects={content.projects} />
      </Reveal>
    </Section>
  );
}
