"use client";

import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import { useState } from "react";
import type { Project, ProjectCategory } from "@/content/types";
import { useI18n } from "@/lib/i18n/use-i18n";
import { cn } from "@/lib/utils";
import { ProjectCard } from "./project-card";
import { ProjectDialog } from "./project-dialog";

type Filter = "all" | ProjectCategory;

const categoryOrder: ProjectCategory[] = ["fullstack", "frontend", "backend"];

export function ProjectGrid({ projects }: { projects: Project[] }) {
  const { t, content } = useI18n();
  const { categoryLabels } = content;
  const [filter, setFilter] = useState<Filter>("all");
  // Store the slug, not the object, so the dialog follows a language switch.
  const [openSlug, setOpenSlug] = useState<string | null>(null);
  const open = projects.find((p) => p.slug === openSlug) ?? null;
  // Only offer filters for categories that actually have projects.
  const filters: Filter[] = ["all", ...categoryOrder.filter((c) => projects.some((p) => p.category === c))];
  const visible = filter === "all" ? projects : projects.filter((p) => p.category === filter);

  const count = (f: Filter) => (f === "all" ? projects.length : projects.filter((p) => p.category === f).length);

  return (
    <div>
      <LayoutGroup id="project-filters">
        <div role="group" aria-label={t.projects.filterLabel} className="mb-10 flex flex-wrap gap-2">
          {filters.map((f) => {
            const active = filter === f;
            return (
              <button
                key={f}
                type="button"
                aria-pressed={active}
                onClick={() => setFilter(f)}
                className={cn(
                  "relative rounded-md border px-4 py-2 font-mono text-xs tracking-[0.12em] uppercase transition-colors",
                  active
                    ? "border-signal/50 text-bg"
                    : "border-line text-muted hover:border-line-strong hover:text-fg",
                )}
              >
                {active && (
                  <motion.span
                    layoutId="filter-pill"
                    className="absolute inset-0 rounded-[5px] bg-signal"
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                  />
                )}
                <span className="relative">
                  {f === "all" ? t.projects.all : categoryLabels[f]}
                  <span className={cn("ms-2", active ? "text-bg/70" : "text-dim")}>{count(f)}</span>
                </span>
              </button>
            );
          })}
        </div>
      </LayoutGroup>

      <p className="sr-only" aria-live="polite">
        {t.projects.showing(visible.length)}
      </p>

      <motion.ul layout className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout" initial={false}>
          {visible.map((project) => (
            <motion.li
              key={project.slug}
              layout
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            >
              <ProjectCard
                project={project}
                index={projects.indexOf(project)}
                categoryLabel={categoryLabels[project.category]}
                onOpen={(p) => setOpenSlug(p.slug)}
              />
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>

      {visible.length === 0 && (
        <p className="rounded-lg border border-dashed border-line p-10 text-center font-mono text-sm text-dim">
          {t.projects.empty}
        </p>
      )}

      <ProjectDialog
        project={open}
        categoryLabel={open ? categoryLabels[open.category] : ""}
        onClose={() => setOpenSlug(null)}
      />
    </div>
  );
}
