import { Mail } from "lucide-react";
import type { ReactNode } from "react";
import { GithubIcon, LinkedinIcon, WhatsappIcon } from "@/components/icons/brand";
import { site } from "@/content/site";
import { cn, whatsappUrl } from "@/lib/utils";

export type Channel = {
  id: "email" | "github" | "linkedin" | "whatsapp";
  label: string;
  /** Empty when not configured. */
  href: string;
  display: string;
  icon: ReactNode;
  external: boolean;
};

/** Contact channels derived from content/site.ts. Unset ones have an empty href. */
export function getChannels(): Channel[] {
  const { email, github, linkedin, whatsapp } = site.contact;
  return [
    {
      id: "email",
      label: "Email",
      href: email ? `mailto:${email}` : "",
      display: email,
      icon: <Mail size={18} aria-hidden />,
      external: false,
    },
    {
      id: "github",
      label: "GitHub",
      href: github,
      display: github.replace(/^https?:\/\/(www\.)?/, ""),
      icon: <GithubIcon />,
      external: true,
    },
    {
      id: "linkedin",
      label: "LinkedIn",
      href: linkedin,
      display: linkedin.replace(/^https?:\/\/(www\.)?/, ""),
      icon: <LinkedinIcon />,
      external: true,
    },
    {
      id: "whatsapp",
      label: "WhatsApp",
      href: whatsappUrl(whatsapp),
      display: whatsapp ? `+${whatsapp.replace(/\D/g, "")}` : "",
      icon: <WhatsappIcon />,
      external: true,
    },
  ];
}

/** Icon row of configured channels only — renders nothing if none are set. */
export function SocialLinks({ className }: { className?: string }) {
  const channels = getChannels().filter((c) => c.href);
  if (channels.length === 0) return null;

  return (
    <ul className={cn("flex gap-2", className)}>
      {channels.map((c) => (
        <li key={c.id}>
          <a
            href={c.href}
            aria-label={c.label}
            className="grid size-10 place-items-center rounded-md border border-line text-muted transition-colors hover:border-signal/60 hover:text-signal"
            {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          >
            {c.icon}
          </a>
        </li>
      ))}
    </ul>
  );
}
