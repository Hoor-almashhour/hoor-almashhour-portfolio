import { ArrowUpRight } from "lucide-react";
import { ScrollLine } from "@/components/experience/scroll-line";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { SampleBadge, Tag } from "@/components/ui/tag";
import { experience } from "@/content/experience";
import { cn } from "@/lib/utils";

export function Experience() {
  return (
    <Section
      id="experience"
      index={2}
      kicker="Experience"
      title="career.log"
      description="A chronological log of roles and responsibilities, most recent first."
    >
      <ScrollLine>
        <ol className="space-y-10">
          {experience.map((job, i) => {
            const current = job.end.toLowerCase() === "present";
            return (
              <li key={i} className="relative grid gap-4 pl-10 md:grid-cols-[184px_1fr] md:gap-10 md:pl-0">
                {/* Node */}
                <span
                  aria-hidden
                  className={cn(
                    "absolute top-1.5 left-0 grid size-[15px] place-items-center rounded-full border bg-bg md:left-[176px]",
                    current ? "border-signal" : "border-line-strong",
                  )}
                >
                  <span className={cn("size-[5px] rounded-full", current ? "animate-pulse-dot bg-signal" : "bg-dim")} />
                </span>

                {/* Period */}
                <Reveal className="md:pr-10 md:text-right">
                  <p className="font-mono text-xs tracking-wider text-muted uppercase">
                    <time>{job.start}</time> <span className="text-dim">→</span>{" "}
                    <time className={current ? "text-signal" : undefined}>{job.end}</time>
                  </p>
                  <p className="mt-1 font-mono text-[11px] text-dim">{job.type}</p>
                </Reveal>

                {/* Entry */}
                <Reveal delay={0.06}>
                  <article className="group rounded-lg border border-line bg-panel/60 p-6 transition-colors hover:border-line-strong sm:p-7">
                    <header className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <h3 className="font-display text-xl font-semibold text-fg sm:text-2xl">{job.role}</h3>
                        <p className="mt-1 font-mono text-sm text-signal">
                          {job.companyUrl ? (
                            <a
                              href={job.companyUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 hover:underline"
                            >
                              @{job.company} <ArrowUpRight size={13} aria-hidden />
                            </a>
                          ) : (
                            <>@{job.company}</>
                          )}
                          <span className="text-dim"> · {job.location}</span>
                        </p>
                      </div>
                      <div className="flex gap-2">
                        {job.sample && <SampleBadge />}
                        {current && <Tag tone="signal">Active</Tag>}
                      </div>
                    </header>

                    <p className="mt-4 leading-relaxed text-muted">{job.summary}</p>

                    {job.highlights.length > 0 && (
                      <ul className="mt-4 space-y-2">
                        {job.highlights.map((h, j) => (
                          <li key={j} className="flex gap-3 text-[15px] text-muted">
                            <span aria-hidden className="font-mono text-signal">›</span>
                            {h}
                          </li>
                        ))}
                      </ul>
                    )}

                    <ul className="mt-5 flex flex-wrap gap-2" aria-label="Technologies">
                      {job.tech.map((t) => (
                        <li key={t}>
                          <Tag>{t}</Tag>
                        </li>
                      ))}
                    </ul>
                  </article>
                </Reveal>
              </li>
            );
          })}
        </ol>
      </ScrollLine>
    </Section>
  );
}
