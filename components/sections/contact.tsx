import { ArrowUpRight, Lock } from "lucide-react";
import { ContactForm } from "@/components/contact/contact-form";
import { getChannels } from "@/components/layout/social-links";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { TerminalWindow } from "@/components/ui/terminal-window";
import { site } from "@/content/site";

export function Contact() {
  const channels = getChannels();

  return (
    <Section
      id="contact"
      index={6}
      kicker="Contact"
      title="open_channel()"
      description="Have a project, a role, or an idea worth building? Send a message and I'll get back to you."
    >
      <div className="grid gap-6 lg:grid-cols-12">
        <Reveal className="lg:col-span-5">
          <div className="flex h-full flex-col gap-4">
            <ul className="space-y-3">
              {channels.map((c) => (
                <li key={c.id}>
                  {c.href ? (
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
                        <span className="block truncate text-fg">{c.display}</span>
                      </span>
                      <ArrowUpRight
                        size={16}
                        aria-hidden
                        className="ml-auto shrink-0 text-dim transition-[color,transform] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-signal"
                      />
                    </a>
                  ) : (
                    <div className="flex items-center gap-4 rounded-lg border border-dashed border-line p-4 opacity-70">
                      <span className="grid size-11 shrink-0 place-items-center rounded-md border border-line bg-bg text-dim">
                        {c.icon}
                      </span>
                      <span>
                        <span className="block font-mono text-[11px] tracking-[0.16em] text-dim uppercase">{c.label}</span>
                        <span className="block font-mono text-xs text-dim">
                          not configured · set in <span className="text-muted">content/site.ts</span>
                        </span>
                      </span>
                    </div>
                  )}
                </li>
              ))}
            </ul>

            <div className="mt-auto rounded-lg border border-line bg-panel/40 p-4 font-mono text-[11px] leading-relaxed text-dim">
              <p className="flex items-center gap-2 text-muted">
                <Lock size={12} aria-hidden className="text-signal" /> secure channel
              </p>
              <p className="mt-1">
                Messages are validated on the server and stored privately. Your details are only used to reply to you.
              </p>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.08} className="lg:col-span-7">
          <TerminalWindow title="~/contact/new_message.sh" status={<span className="text-signal">● ready</span>}>
            <ContactForm fallbackEmail={site.contact.email} />
          </TerminalWindow>
        </Reveal>
      </div>
    </Section>
  );
}
