import { ProjectGrid } from "@/components/projects/project-grid";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { projects } from "@/content/projects";

export function Projects() {
  return (
    <Section
      id="projects"
      index={3}
      kicker="Projects"
      title="deployments/"
      description="Selected work across the stack — filter by layer to see interfaces, services, or complete products."
    >
      <Reveal>
        <ProjectGrid projects={projects} />
      </Reveal>
    </Section>
  );
}
