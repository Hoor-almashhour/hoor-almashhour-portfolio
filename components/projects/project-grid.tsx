"use client";

import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import { useState } from "react";
import { categoryLabels } from "@/content/projects";
import type { Project, ProjectCategory } from "@/content/types";
import { cn } from "@/lib/utils";
import { ProjectCard } from "./project-card";

type Filter = "all" | ProjectCategory;

const filters: Filter[] = ["all", "frontend", "backend", "fullstack"];

export function ProjectGrid({ projects }: { projects: Project[] }) {
  const [filter, setFilter] = useState<Filter>("all");
  const visible = filter === "all" ? projects : projects.filter((p) => p.category === filter);

  const count = (f: Filter) => (f === "all" ? projects.length : projects.filter((p) => p.category === f).length);

  return (
    <div>
      <LayoutGroup id="project-filters">
        <div role="group" aria-label="Filter projects by category" className="mb-10 flex flex-wrap gap-2">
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
                  {f === "all" ? "All" : categoryLabels[f]}
                  <span className={cn("ml-2", active ? "text-bg/60" : "text-dim")}>{count(f)}</span>
                </span>
              </button>
            );
          })}
        </div>
      </LayoutGroup>

      <p className="sr-only" aria-live="polite">
        Showing {visible.length} {visible.length === 1 ? "project" : "projects"}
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
              <ProjectCard project={project} index={projects.indexOf(project)} />
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>

      {visible.length === 0 && (
        <p className="rounded-lg border border-dashed border-line p-10 text-center font-mono text-sm text-dim">
          No projects in this category yet.
        </p>
      )}
    </div>
  );
}
