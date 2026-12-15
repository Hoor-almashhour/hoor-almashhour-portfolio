"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, CalendarDays, X } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef } from "react";
import { GithubIcon } from "@/components/icons/brand";
import { Tag } from "@/components/ui/tag";
import type { Project } from "@/content/types";
import { useI18n } from "@/lib/i18n/use-i18n";
import { formatDate } from "@/lib/utils";

type ProjectDialogProps = {
  project: Project | null;
  categoryLabel: string;
  onClose: () => void;
};

/**
 * Full project write-up in a native modal <dialog>: the browser handles the
 * focus trap, Escape and the top layer; focus returns to the opener on close.
 */
export function ProjectDialog({ project, categoryLabel, onClose }: ProjectDialogProps) {
  const { t, locale } = useI18n();
  const ref = useRef<HTMLDialogElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog || !project) return;
    if (!dialog.open) dialog.showModal();
    const root = document.documentElement;
    const previous = root.style.overflow;
    root.style.overflow = "hidden";
    return () => {
      root.style.overflow = previous;
      if (dialog.open) dialog.close();
    };
  }, [project]);

  if (!project) return null;
  const headingId = `project-${project.slug}-title`;
  const shot = project.screenshot ?? project.image;

  return (
    <dialog
      ref={ref}
      aria-labelledby={headingId}
      onClose={onClose}
      onClick={(e) => {
        // A click on the dialog element itself is a click on the backdrop.
        if (e.target === e.currentTarget) onClose();
      }}
      className="project-dialog fixed inset-0 m-auto h-fit max-h-[min(92dvh,960px)] w-[min(1040px,calc(100%-1.5rem))] overflow-hidden rounded-lg border border-line-strong bg-panel p-0 text-fg shadow-2xl backdrop:bg-bg/80 backdrop:backdrop-blur-sm"
    >
      <motion.div
        initial={reduce ? false : { opacity: 0, y: 16, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        className="flex max-h-[min(92dvh,960px)] flex-col"
      >
        {/* Title bar */}
        <header className="flex items-center justify-between gap-4 border-b border-line px-5 py-3 sm:px-6">
          <div className="flex min-w-0 items-center gap-2" aria-hidden>
            <span className="size-2.5 rounded-full bg-line-strong" />
            <span className="size-2.5 rounded-full bg-line-strong" />
            <span className="size-2.5 rounded-full bg-signal/70" />
            <span dir="ltr" className="ms-2 truncate font-mono text-xs text-dim">
              ~/projects/{project.slug}
            </span>
          </div>
          <button
            type="button"
            autoFocus
            onClick={onClose}
            aria-label={t.projects.close}
            className="grid size-9 shrink-0 place-items-center rounded-md border border-line text-muted transition-colors hover:border-signal/60 hover:text-signal"
          >
            <X size={17} aria-hidden />
          </button>
        </header>

        <div className="grid min-h-0 flex-1 overflow-y-auto lg:grid-cols-[1.1fr_1fr] lg:overflow-hidden">
          {/* Screenshot: full-page captures scroll inside their frame. */}
          {shot && (
            <figure className="border-b border-line bg-bg/60 lg:min-h-0 lg:border-e lg:border-b-0">
              <div className="max-h-72 overflow-y-auto sm:max-h-96 lg:h-full lg:max-h-none">
                <Image
                  src={shot}
                  alt={t.projects.screenshotAlt(project.name)}
                  width={1280}
                  height={800}
                  sizes="(min-width: 1024px) 560px, 100vw"
                  className="h-auto w-full"
                />
              </div>
              {project.screenshot && (
                <figcaption className="border-t border-line px-4 py-2 font-mono text-[11px] text-dim">
                  ↕ {t.projects.fullScreenshot}
                </figcaption>
              )}
            </figure>
          )}

          <div className="p-5 sm:p-7 lg:min-h-0 lg:overflow-y-auto">
            <div className="flex flex-wrap gap-2">
              <Tag tone="signal">{categoryLabel}</Tag>
              {project.kind && <Tag>{project.kind}</Tag>}
              {project.featured && <Tag tone="amber">{t.projects.featured}</Tag>}
            </div>

            <h2 id={headingId} className="mt-4 font-display text-3xl font-semibold tracking-tight text-fg">
              {project.name}
            </h2>
            {project.date && (
              <p className="mt-2 flex items-center gap-2 font-mono text-xs text-dim">
                <CalendarDays size={13} aria-hidden className="text-signal" />
                <span className="sr-only">{t.projects.released}: </span>
                {formatDate(project.date, locale)}
              </p>
            )}

            <p className="mt-5 leading-relaxed text-muted">{project.longDescription}</p>

            {project.features.length > 0 && (
              <>
                <h3 className="mt-7 font-mono text-[11px] tracking-[0.18em] text-dim uppercase">{t.projects.features}</h3>
                <ul className="mt-3 space-y-2">
                  {project.features.map((f) => (
                    <li key={f} className="flex gap-3 text-[15px] leading-relaxed text-muted">
                      <span aria-hidden className="font-mono text-signal rtl:-scale-x-100">›</span>
                      {f}
                    </li>
                  ))}
                </ul>
              </>
            )}

            <h3 className="mt-7 font-mono text-[11px] tracking-[0.18em] text-dim uppercase">{t.projects.technologies}</h3>
            <ul className="mt-3 flex flex-wrap gap-1.5">
              {project.tech.map((tech) => (
                <li key={tech}>
                  <Tag>{tech}</Tag>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap gap-3">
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
            </div>
          </div>
        </div>
      </motion.div>
    </dialog>
  );
}
