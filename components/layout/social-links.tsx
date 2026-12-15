"use client";

import { Mail, Phone } from "lucide-react";
import type { ReactNode } from "react";
import {
  FacebookIcon,
  GithubIcon,
  InstagramIcon,
  LinkedinIcon,
  WhatsappIcon,
  XIcon,
} from "@/components/icons/brand";
import { site } from "@/content/site";
import type { SocialLinks as SocialLinksConfig } from "@/content/types";
import type { Messages } from "@/lib/i18n/messages";
import { useI18n } from "@/lib/i18n/use-i18n";
import { cn, whatsappUrl } from "@/lib/utils";

export type Channel = {
  id: "email" | "phone" | "github" | "linkedin" | "whatsapp";
  label: string;
  /** Empty when not configured. */
  href: string;
  display: string;
  icon: ReactNode;
  external: boolean;
};

const englishLabels: Messages["contact"]["channels"] = {
  email: "Email",
  phone: "Call me",
  github: "GitHub",
  linkedin: "LinkedIn",
  whatsapp: "WhatsApp",
};

const stripProtocol = (url: string) => url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

/** Contact channels derived from content/site.ts. Unset ones have an empty href. */
export function getChannels(labels: Messages["contact"]["channels"] = englishLabels): Channel[] {
  const { email, phone, github, linkedin, whatsapp } = site.contact;
  return [
    {
      id: "email",
      label: labels.email,
      href: email ? `mailto:${email}` : "",
      display: email,
      icon: <Mail size={18} aria-hidden />,
      external: false,
    },
    {
      id: "phone",
      label: labels.phone,
      href: phone ? `tel:${phone.replace(/[^\d+]/g, "")}` : "",
      display: phone,
      icon: <Phone size={18} aria-hidden />,
      external: false,
    },
    {
      id: "github",
      label: labels.github,
      href: github,
      display: stripProtocol(github),
      icon: <GithubIcon />,
      external: true,
    },
    {
      id: "linkedin",
      label: labels.linkedin,
      href: linkedin,
      display: stripProtocol(linkedin),
      icon: <LinkedinIcon />,
      external: true,
    },
    {
      id: "whatsapp",
      label: labels.whatsapp,
      href: whatsappUrl(whatsapp),
      display: whatsapp ? `+${whatsapp.replace(/\D/g, "")}` : "",
      icon: <WhatsappIcon />,
      external: true,
    },
  ];
}

type Social = { id: keyof SocialLinksConfig; href: string; icon: ReactNode };

/** Social profiles (Facebook, X, Instagram) that have a URL set. */
export function getSocials(): Social[] {
  const icons: Record<keyof SocialLinksConfig, ReactNode> = {
    facebook: <FacebookIcon />,
    x: <XIcon />,
    instagram: <InstagramIcon />,
  };
  return (Object.keys(icons) as Array<keyof SocialLinksConfig>)
    .map((id) => ({ id, href: site.socials[id], icon: icons[id] }))
    .filter((s) => s.href);
}

/**
 * Icon row of every configured link: GitHub, LinkedIn, email, then social
 * profiles. Renders nothing if none are set.
 */
export function SocialLinks({ className }: { className?: string }) {
  const { t } = useI18n();
  const channels = getChannels(t.contact.channels).filter((c) => c.href && c.id !== "phone");
  const links = [
    ...channels.map((c) => ({ key: c.id, href: c.href, label: c.label, icon: c.icon, external: c.external })),
    ...getSocials().map((s) => ({
      key: s.id,
      href: s.href,
      label: t.contact.socialNames[s.id],
      icon: s.icon,
      external: true,
    })),
  ];
  if (links.length === 0) return null;

  return (
    <ul className={cn("flex flex-wrap gap-2", className)}>
      {links.map((l) => (
        <li key={l.key}>
          <a
            href={l.href}
            aria-label={l.label}
            title={l.label}
            className="grid size-10 place-items-center rounded-md border border-line text-muted transition-colors hover:border-signal/60 hover:text-signal"
            {...(l.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          >
            {l.icon}
          </a>
        </li>
      ))}
    </ul>
  );
}
