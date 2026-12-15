"use client";

import { ArrowUpRight, BadgeCheck, Lock, MapPin } from "lucide-react";
import { ContactForm } from "@/components/contact/contact-form";
import { getChannels, getSocials } from "@/components/layout/social-links";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { TerminalWindow } from "@/components/ui/terminal-window";
import { messages } from "@/lib/i18n/messages";
import { useI18n } from "@/lib/i18n/use-i18n";

export function Contact() {
  const { t, content } = useI18n();
  const channels = getChannels(t.contact.channels).filter((c) => c.href);
  const socials = getSocials();
  const { guarantee } = content.site;
  const copy = t.sections.contact;

  return (
    <Section
      id="contact"
      index={6}
      kicker={copy.kicker}
      title={copy.title}
      code={messages.en.sections.contact.title}
      description={copy.description}
    >
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <Reveal className="lg:col-span-5">
          <div className="flex h-full flex-col gap-4">
            <ul className="space-y-3">
              {channels.map((c) => (
                <li key={c.id}>
                  <a
                    href={c.href}
                    {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="group flex items-center gap-4 rounded-lg border border-line bg-panel/60 p-4 transition-colors hover:border-signal/50"
                  >
                    <span className="grid size-11 shrink-0 place-items-center rounded-md border border-line-strong bg-bg text-muted transition-colors group-hover:border-signal/60 group-hover:text-signal">
                      {c.icon}
                    </span>
                    <span className="min-w-0">
                      <span className="block font-mono text-[11px] tracking-[0.16em] text-dim uppercase">{c.label}</span>
                      <span dir="ltr" className="block truncate text-start text-fg">{c.display}</span>
                    </span>
                    <ArrowUpRight
                      size={16}
                      aria-hidden
                      className="ms-auto shrink-0 text-dim transition-[color,transform] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-signal rtl:-scale-x-100 rtl:group-hover:-translate-x-0.5"
                    />
                  </a>
                </li>
              ))}
              <li>
                <div className="flex items-center gap-4 rounded-lg border border-line bg-panel/60 p-4">
                  <span className="grid size-11 shrink-0 place-items-center rounded-md border border-line-strong bg-bg text-muted">
                    <MapPin size={18} aria-hidden />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-mono text-[11px] tracking-[0.16em] text-dim uppercase">{t.contact.address}</span>
                    <span className="block text-fg">{content.site.location}</span>
                  </span>
                </div>
              </li>
            </ul>

            {socials.length > 0 && (
              <div className="flex flex-wrap items-center gap-3 rounded-lg border border-line bg-panel/40 p-4">
                <span className="font-mono text-[11px] tracking-[0.16em] text-dim uppercase">{t.contact.socials}</span>
                <ul className="ms-auto flex gap-2">
                  {socials.map((s) => (
                    <li key={s.id}>
                      <a
                        href={s.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={t.contact.socialNames[s.id]}
                        title={t.contact.socialNames[s.id]}
                        className="grid size-10 place-items-center rounded-md border border-line-strong bg-bg text-muted transition-colors hover:border-signal/60 hover:text-signal"
                      >
                        {s.icon}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="relative overflow-hidden rounded-lg border border-signal/30 bg-signal/[0.06] p-5">
              <div aria-hidden className="absolute -end-10 -top-10 size-32 rounded-full bg-signal/10 blur-2xl" />
              <p className="relative flex items-center gap-2 font-display text-lg font-semibold text-fg">
                <BadgeCheck size={18} aria-hidden className="text-signal" /> {guarantee.title}
              </p>
              <p className="relative mt-2 text-[15px] leading-relaxed text-muted">
                {guarantee.body} <strong className="font-semibold text-signal">{guarantee.emphasis}</strong>
              </p>
            </div>

            <div className="mt-auto rounded-lg border border-line bg-panel/40 p-4 font-mono text-[11px] leading-relaxed text-dim">
              <p className="flex items-center gap-2 text-muted">
                <Lock size={12} aria-hidden className="text-signal" /> {t.contact.secureChannel}
              </p>
              <p className="mt-1">
                {t.contact.secureText}
              </p>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.08} className="lg:col-span-7">
          <TerminalWindow title="~/contact/new_message.sh" status={<span className="text-signal">● {t.contact.ready}</span>}>
            <ContactForm fallbackEmail={content.site.contact.email} />
          </TerminalWindow>
        </Reveal>
      </div>
    </Section>
  );
}
