"use client";

import { ArrowUpRight, Maximize2 } from "lucide-react";
import Image from "next/image";
import { GithubIcon } from "@/components/icons/brand";
import { SampleBadge, Tag } from "@/components/ui/tag";
import type { Project } from "@/content/types";
import { useI18n } from "@/lib/i18n/use-i18n";
import { formatDate, pad } from "@/lib/utils";
import { ProjectVisual } from "./project-visual";

type ProjectCardProps = {
  project: Project;
  index: number;
  categoryLabel: string;
  onOpen: (project: Project) => void;
};

export function ProjectCard({ project, index, categoryLabel, onOpen }: ProjectCardProps) {
  const { t, locale } = useI18n();
  const hasLinks = Boolean(project.github || project.live);

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-lg border border-line bg-panel/70 transition-[border-color,transform,box-shadow] duration-300 hover:-translate-y-1 hover:border-signal/40 hover:shadow-glow">
      {/* Screenshot — opens the details dialog */}
      {/* Mouse convenience only: the Details button below is the accessible control. */}
      <button
        type="button"
        tabIndex={-1}
        aria-hidden
        onClick={() => onOpen(project)}
        className="relative block aspect-[16/10] w-full overflow-hidden border-b border-line text-start"
      >
        <span className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-[1.04]">
          {project.image ? (
            <Image
              src={project.image}
              alt=""
              fill
              sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw"
              className="object-cover object-top"
            />
          ) : (
            <ProjectVisual category={project.category} seed={index} />
          )}
        </span>
        <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-panel via-transparent to-transparent opacity-70" />
        <span
          aria-hidden
          className="absolute inset-0 grid place-items-center bg-bg/50 opacity-0 backdrop-blur-[2px] transition-opacity duration-300 group-hover:opacity-100"
        >
          <span className="inline-flex items-center gap-2 rounded-md border border-signal/50 bg-bg/80 px-3 py-2 font-mono text-xs tracking-wide text-signal uppercase">
            <Maximize2 size={14} /> {t.projects.details}
          </span>
        </span>
        <span className="absolute start-3 top-3 flex gap-2">
          <Tag tone="signal" className="bg-bg/80 backdrop-blur">
            {categoryLabel}
          </Tag>
          {project.sample && <SampleBadge className="bg-bg/80 backdrop-blur" />}
        </span>
        <span aria-hidden className="absolute end-3 top-3 rounded-sm bg-bg/70 px-1.5 font-mono text-[11px] text-dim">
          #{pad(index + 1, 3)}
        </span>
      </button>

      {/* Body */}
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex items-baseline justify-between gap-3">
          <h3 className="font-display text-xl font-semibold text-fg transition-colors group-hover:text-signal">
            {project.name}
          </h3>
          {project.date && (
            <span className="shrink-0 font-mono text-xs text-dim">{formatDate(project.date, locale, false)}</span>
          )}
        </div>
        {project.kind && <p className="mt-1 font-mono text-[11px] tracking-wider text-dim uppercase">{project.kind}</p>}
        <p className="mt-3 text-[15px] leading-relaxed text-muted">{project.description}</p>

        <ul className="mt-5 flex flex-wrap gap-1.5" aria-label={t.projects.technologies}>
          {project.tech.map((tech) => (
            <li key={tech}>
              <Tag>{tech}</Tag>
            </li>
          ))}
        </ul>

        <div className="mt-auto flex flex-wrap items-center gap-2 pt-6">
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t.projects.demoLabel(project.name)}
              className="inline-flex items-center gap-2 rounded-md bg-signal/10 px-3 py-2 font-mono text-xs tracking-wide text-signal uppercase transition-colors hover:bg-signal hover:text-bg"
            >
              {t.projects.liveDemo} <ArrowUpRight size={14} aria-hidden className="rtl:-scale-x-100" />
            </a>
          )}
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t.projects.sourceLabel(project.name)}
              className="inline-flex items-center gap-2 rounded-md border border-line-strong px-3 py-2 font-mono text-xs tracking-wide text-muted uppercase transition-colors hover:border-signal/60 hover:text-signal"
            >
              <GithubIcon size={14} /> {t.projects.code}
            </a>
          )}
          <button
            type="button"
            onClick={() => onOpen(project)}
            aria-label={t.projects.detailsLabel(project.name)}
            className="ms-auto inline-flex items-center gap-1.5 px-1 py-2 font-mono text-xs tracking-wide text-dim uppercase transition-colors hover:text-signal"
          >
            {t.projects.details} <Maximize2 size={13} aria-hidden />
          </button>
          {!hasLinks && <p className="w-full font-mono text-[11px] text-dim">{t.projects.noLinks}</p>}
        </div>
      </div>
    </article>
  );
}
