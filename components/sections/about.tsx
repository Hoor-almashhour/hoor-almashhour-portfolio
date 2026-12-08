import { Award, ExternalLink, GraduationCap, Layers, Server, type LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { SampleBadge, Tag } from "@/components/ui/tag";
import { TerminalWindow } from "@/components/ui/terminal-window";
import { profile } from "@/content/profile";
import { site } from "@/content/site";
import type { ExpertiseArea } from "@/content/types";

export function About() {
  return (
    <Section
      id="about"
      index={1}
      kicker="About"
      title="profile.json"
      description="Who I am, what I build on each side of the stack, and where I learned it."
    >
      <div className="grid gap-6 lg:grid-cols-12">
        <Reveal className="lg:col-span-7">
          <TerminalWindow title="~/about/profile.json" status="utf-8 · read-only" className="h-full">
            <div className="font-mono text-[13px] leading-7">
              <p className="text-dim">{"{"}</p>
              <dl className="pl-4 sm:pl-6">
                <JsonRow k="name" v={site.name} />
                <JsonRow k="role" v={site.role} />
                <JsonRow k="location" v={site.location} />
                <JsonRow k="status" v={site.availability} last />
              </dl>
              <p className="text-dim">{"}"}</p>
            </div>
            <div className="mt-6 space-y-4 border-t border-line pt-6 text-[15px] leading-relaxed text-muted">
              {profile.bio.map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </div>
          </TerminalWindow>
        </Reveal>

        <div className="flex flex-col gap-6 lg:col-span-5">
          <Reveal delay={0.08}>
            <InfoCard icon={GraduationCap} title="Education" path="edu.log">
              <ul className="space-y-4">
                {profile.education.map((edu, i) => (
                  <li key={i}>
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="font-medium text-fg">{edu.degree}</p>
                      {edu.sample && <SampleBadge />}
                    </div>
                    <p className="text-sm text-muted">{edu.institution}</p>
                    <p className="mt-1 font-mono text-xs text-dim">{edu.period}</p>
                  </li>
                ))}
              </ul>
            </InfoCard>
          </Reveal>

          <Reveal delay={0.14}>
            <InfoCard icon={Award} title="Certifications" path="certs.d">
              <ul className="divide-y divide-line">
                {profile.certifications.map((cert, i) => (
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
                        aria-label={`Verify ${cert.name}`}
                      >
                        <ExternalLink size={15} aria-hidden />
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </InfoCard>
          </Reveal>
        </div>

        <Reveal delay={0.05} className="lg:col-span-6">
          <ExpertiseCard area={profile.frontend} icon={Layers} path="layer.client" />
        </Reveal>
        <Reveal delay={0.12} className="lg:col-span-6">
          <ExpertiseCard area={profile.backend} icon={Server} path="layer.server" />
        </Reveal>
      </div>
    </Section>
  );
}

function JsonRow({ k, v, last }: { k: string; v: string; last?: boolean }) {
  return (
    <div className="flex flex-wrap gap-x-2">
      <dt className="text-signal">&quot;{k}&quot;:</dt>
      <dd className="text-amber">
        &quot;{v}&quot;{!last && <span className="text-dim">,</span>}
      </dd>
    </div>
  );
}

function InfoCard({
  icon: Icon,
  title,
  path,
  children,
}: {
  icon: LucideIcon;
  title: string;
  path: string;
  children: ReactNode;
}) {
  return (
    <div className="h-full rounded-lg border border-line bg-panel/60 p-6 transition-colors hover:border-line-strong">
      <div className="mb-5 flex items-center justify-between">
        <h3 className="flex items-center gap-3 font-display text-lg font-semibold text-fg">
          <span className="grid size-9 place-items-center rounded-md border border-signal/30 bg-signal/10 text-signal">
            <Icon size={17} aria-hidden />
          </span>
          {title}
        </h3>
        <span className="font-mono text-[11px] text-dim">{path}</span>
      </div>
      {children}
    </div>
  );
}

function ExpertiseCard({ area, icon: Icon, path }: { area: ExpertiseArea; icon: LucideIcon; path: string }) {
  return (
    <div className="group relative h-full overflow-hidden rounded-lg border border-line bg-panel/60 p-6 transition-colors hover:border-signal/40 sm:p-8">
      <div
        aria-hidden
        className="absolute -top-24 -right-24 size-56 rounded-full bg-signal/5 blur-3xl transition-opacity duration-500 group-hover:bg-signal/10"
      />
      <div className="relative">
        <div className="flex items-center justify-between">
          <span className="grid size-11 place-items-center rounded-md border border-signal/30 bg-signal/10 text-signal">
            <Icon size={20} aria-hidden />
          </span>
          <span className="font-mono text-[11px] text-dim">{path}</span>
        </div>
        <h3 className="mt-6 font-display text-2xl font-semibold text-fg">{area.title} expertise</h3>
        <p className="mt-2 text-muted">{area.summary}</p>
        <ul className="mt-6 flex flex-wrap gap-2">
          {area.skills.map((skill) => (
            <li key={skill}>
              <Tag>{skill}</Tag>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
