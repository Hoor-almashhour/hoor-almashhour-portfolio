"use client";

import { ArrowUpRight, Maximize2 } from "lucide-react";
import Image from "next/image";
import { GithubIcon } from "@/components/icons/brand";
import { Tag } from "@/components/ui/tag";
import type { Project } from "@/content/types";
import { useI18n } from "@/lib/i18n/use-i18n";
import { cn, formatDate, pad } from "@/lib/utils";
import { ProjectVisual } from "./project-visual";

type FeaturedProjectProps = {
  project: Project;
  index: number;
  categoryLabel: string;
  onOpen: (project: Project) => void;
};

/** Large showcase row for a featured project; alternates sides on desktop. */
export function FeaturedProject({ project, index, categoryLabel, onOpen }: FeaturedProjectProps) {
  const { t, locale } = useI18n();
  const flipped = index % 2 === 1;

  return (
    <article className="group grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
      {/* Browser-framed screenshot */}
      {/* Mouse convenience only: the Details button is the accessible control. */}
      <button
        type="button"
        tabIndex={-1}
        aria-hidden
        onClick={() => onOpen(project)}
        className={cn(
          "relative block w-full overflow-hidden rounded-lg border border-line bg-panel text-start shadow-panel transition-[border-color,box-shadow,transform] duration-500 hover:-translate-y-1 hover:border-signal/40 hover:shadow-glow lg:col-span-7",
          flipped && "lg:order-2",
        )}
      >
        <span aria-hidden className="flex items-center gap-1.5 border-b border-line px-3 py-2">
          <span className="size-2 rounded-full bg-line-strong" />
          <span className="size-2 rounded-full bg-line-strong" />
          <span className="size-2 rounded-full bg-signal/70" />
          {project.live && (
            <span dir="ltr" className="ms-3 truncate rounded-sm bg-bg/70 px-2 py-0.5 font-mono text-[10px] text-dim">
              {project.live.replace(/^https?:\/\//, "")}
            </span>
          )}
        </span>
        <span className="relative block aspect-[16/10] overflow-hidden">
          <span className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-[1.03]">
            {project.image ? (
              <Image
                src={project.image}
                alt=""
                fill
                sizes="(min-width: 1024px) 640px, 100vw"
                className="object-cover object-top"
              />
            ) : (
              <ProjectVisual category={project.category} seed={index} />
            )}
          </span>
          <span
            aria-hidden
            className="absolute inset-0 grid place-items-center bg-bg/40 opacity-0 backdrop-blur-[2px] transition-opacity duration-300 group-hover:opacity-100"
          >
            <span className="inline-flex items-center gap-2 rounded-md border border-signal/50 bg-bg/80 px-3 py-2 font-mono text-xs tracking-wide text-signal uppercase">
              <Maximize2 size={14} /> {t.projects.details}
            </span>
          </span>
        </span>
      </button>

      {/* Copy */}
      <div className={cn("lg:col-span-5", flipped && "lg:order-1")}>
        <p className="flex flex-wrap items-center gap-3 font-mono text-xs text-dim">
          <span className="text-signal">{pad(index + 1)}</span>
          <span aria-hidden className="h-px w-8 bg-line-strong" />
          {project.kind && <span className="tracking-wider uppercase">{project.kind}</span>}
          {project.date && <span>· {formatDate(project.date, locale, false)}</span>}
        </p>
        <h3 className="mt-4 font-display text-3xl font-semibold tracking-tight text-fg sm:text-4xl">{project.name}</h3>
        <div className="mt-3">
          <Tag tone="signal">{categoryLabel}</Tag>
        </div>
        <p className="mt-5 leading-relaxed text-muted sm:text-lg">{project.description}</p>

        <ul className="mt-5 space-y-2">
          {project.features.slice(0, 3).map((f) => (
            <li key={f} className="flex gap-3 text-[15px] text-muted">
              <span aria-hidden className="font-mono text-signal rtl:-scale-x-100">›</span>
              {f}
            </li>
          ))}
        </ul>

        <ul className="mt-6 flex flex-wrap gap-1.5" aria-label={t.projects.technologies}>
          {project.tech.map((tech) => (
            <li key={tech}>
              <Tag>{tech}</Tag>
            </li>
          ))}
        </ul>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t.projects.demoLabel(project.name)}
              className="inline-flex items-center gap-2 rounded-md bg-signal px-4 py-2.5 font-mono text-xs font-medium tracking-wide text-bg uppercase transition-colors hover:bg-signal-bright"
            >
              {t.projects.liveDemo} <ArrowUpRight size={15} aria-hidden className="rtl:-scale-x-100" />
            </a>
          )}
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t.projects.sourceLabel(project.name)}
              className="inline-flex items-center gap-2 rounded-md border border-line-strong px-4 py-2.5 font-mono text-xs tracking-wide text-fg uppercase transition-colors hover:border-signal/60 hover:text-signal"
            >
              <GithubIcon size={15} /> {t.projects.code}
            </a>
          )}
          <button
            type="button"
            onClick={() => onOpen(project)}
            aria-label={t.projects.detailsLabel(project.name)}
            className="inline-flex items-center gap-1.5 px-1 py-2.5 font-mono text-xs tracking-wide text-muted uppercase transition-colors hover:text-signal"
          >
            {t.projects.details} <Maximize2 size={13} aria-hidden />
          </button>
        </div>
      </div>
    </article>
  );
}
