import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { GithubIcon } from "@/components/icons/brand";
import { SampleBadge, Tag } from "@/components/ui/tag";
import { categoryLabels } from "@/content/projects";
import type { Project } from "@/content/types";
import { pad } from "@/lib/utils";
import { ProjectVisual } from "./project-visual";

export function ProjectCard({ project, index }: { project: Project; index: number }) {
  const hasLinks = Boolean(project.github || project.live);

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-lg border border-line bg-panel/70 transition-[border-color,transform,box-shadow] duration-300 hover:-translate-y-1 hover:border-signal/40 hover:shadow-[0_20px_60px_-25px_rgba(61,255,162,0.25)]">
      {/* Screenshot */}
      <div className="relative aspect-[16/10] overflow-hidden border-b border-line">
        <div className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-[1.04]">
          {project.image ? (
            <Image
              src={project.image}
              alt={`Screenshot of ${project.name}`}
              fill
              sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw"
              className="object-cover"
            />
          ) : (
            <ProjectVisual category={project.category} seed={index} />
          )}
        </div>
        <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-panel via-transparent to-transparent opacity-70" />
        <div className="absolute top-3 left-3 flex gap-2">
          <Tag tone="signal" className="bg-bg/80 backdrop-blur">
            {categoryLabels[project.category]}
          </Tag>
          {project.sample && <SampleBadge className="bg-bg/80 backdrop-blur" />}
        </div>
        <span aria-hidden className="absolute top-3 right-3 font-mono text-[11px] text-dim">
          #{pad(index + 1, 3)}
        </span>
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex items-baseline justify-between gap-3">
          <h3 className="font-display text-xl font-semibold text-fg transition-colors group-hover:text-signal">
            {project.name}
          </h3>
          {project.year && <span className="font-mono text-xs text-dim">{project.year}</span>}
        </div>
        <p className="mt-2 text-[15px] leading-relaxed text-muted">{project.description}</p>

        <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Technologies">
          {project.tech.map((t) => (
            <li key={t}>
              <Tag>{t}</Tag>
            </li>
          ))}
        </ul>

        <div className="mt-auto flex flex-wrap items-center gap-2 pt-6">
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.name} source code on GitHub`}
              className="inline-flex items-center gap-2 rounded-md border border-line-strong px-3 py-2 font-mono text-xs tracking-wide text-muted uppercase transition-colors hover:border-signal/60 hover:text-signal"
            >
              <GithubIcon size={14} /> Code
            </a>
          )}
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.name} live demo`}
              className="inline-flex items-center gap-2 rounded-md bg-signal/10 px-3 py-2 font-mono text-xs tracking-wide text-signal uppercase transition-colors hover:bg-signal hover:text-bg"
            >
              Live demo <ArrowUpRight size={14} aria-hidden />
            </a>
          )}
          {!hasLinks && (
            <p className="font-mono text-[11px] text-dim">{"// repository & demo links not added yet"}</p>
          )}
        </div>
      </div>
    </article>
  );
}
