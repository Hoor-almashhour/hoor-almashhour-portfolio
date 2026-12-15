"use client";

import { Award, BookOpenCheck, ExternalLink, GraduationCap } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { SampleBadge, Tag } from "@/components/ui/tag";
import { messages } from "@/lib/i18n/messages";
import { useI18n } from "@/lib/i18n/use-i18n";

export function Education() {
  const { t, content } = useI18n();
  const { education, certifications } = content.profile;
  const copy = t.sections.education;

  return (
    <Section
      id="education"
      index={1}
      kicker={copy.kicker}
      title={copy.title}
      code={messages.en.sections.education.title}
      description={copy.description}
    >
      <ol className="grid gap-6 md:grid-cols-2">
        {education.map((edu, i) => {
          const Icon = edu.kind === "degree" ? GraduationCap : BookOpenCheck;
          return (
            <li key={i}>
              <Reveal delay={i * 0.08} className="h-full">
                <article className="group relative h-full overflow-hidden rounded-lg border border-line bg-panel/60 p-6 transition-colors hover:border-signal/40 sm:p-8">
                  <div
                    aria-hidden
                    className="absolute -end-20 -top-20 size-52 rounded-full bg-signal/5 blur-3xl transition-colors duration-500 group-hover:bg-signal/10"
                  />
                  <div className="relative">
                    <div className="flex items-center justify-between gap-3">
                      <span className="grid size-12 place-items-center rounded-md border border-signal/30 bg-signal/10 text-signal">
                        <Icon size={22} aria-hidden />
                      </span>
                      <div className="flex gap-2">
                        {edu.sample && <SampleBadge />}
                        <Tag tone={edu.kind === "degree" ? "signal" : "amber"}>
                          {edu.kind === "degree" ? t.education.degree : t.education.training}
                        </Tag>
                      </div>
                    </div>
                    <h3 className="mt-6 font-display text-xl font-semibold text-fg sm:text-2xl">{edu.degree}</h3>
                    <p className="mt-2 font-mono text-sm text-signal">@{edu.institution}</p>
                    <p className="mt-1 font-mono text-xs tracking-wider text-dim uppercase">{edu.period}</p>
                    {edu.details && edu.details.length > 0 && (
                      <ul className="mt-5 space-y-2 border-t border-line pt-5">
                        {edu.details.map((d) => (
                          <li key={d} className="flex gap-3 text-[15px] leading-relaxed text-muted">
                            <span aria-hidden className="font-mono text-signal rtl:-scale-x-100">›</span>
                            {d}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </article>
              </Reveal>
            </li>
          );
        })}
      </ol>

      {certifications.length > 0 && (
        <Reveal delay={0.12} className="mt-6">
          <div className="rounded-lg border border-line bg-panel/60 p-6">
            <h3 className="flex items-center gap-3 font-display text-lg font-semibold text-fg">
              <span className="grid size-9 place-items-center rounded-md border border-signal/30 bg-signal/10 text-signal">
                <Award size={17} aria-hidden />
              </span>
              {t.about.certifications}
            </h3>
            <ul className="mt-5 divide-y divide-line">
              {certifications.map((cert, i) => (
                <li key={i} className="flex items-start justify-between gap-3 py-3 first:pt-0 last:pb-0">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="font-medium text-fg">{cert.name}</p>
                      {cert.sample && <SampleBadge />}
                    </div>
                    <p className="text-sm text-muted">
                      {cert.issuer} <span className="text-dim">· {cert.year}</span>
                    </p>
                  </div>
                  {cert.url && (
                    <a
                      href={cert.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 shrink-0 text-dim transition-colors hover:text-signal"
                      aria-label={t.about.verify(cert.name)}
                    >
                      <ExternalLink size={15} aria-hidden />
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      )}
    </Section>
  );
}
