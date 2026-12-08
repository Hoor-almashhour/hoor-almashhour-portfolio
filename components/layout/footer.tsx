import { ArrowUp } from "lucide-react";
import { navItems } from "@/content/navigation";
import { site } from "@/content/site";
import { SocialLinks } from "./social-links";

export function Footer() {
  return (
    <footer className="relative border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-5 py-12 sm:px-8 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-display text-2xl font-semibold text-fg">{site.name}</p>
          <p className="mt-1 font-mono text-xs tracking-[0.18em] text-dim uppercase">{site.role}</p>
          <SocialLinks className="mt-6" />
        </div>

        <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-3">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="font-mono text-xs tracking-[0.14em] text-muted uppercase transition-colors hover:text-signal"
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>

      <div className="border-t border-line">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-5 font-mono text-[11px] text-dim sm:px-8">
          <p>
            <span className="text-signal">$</span> built with Next.js · TypeScript · Tailwind · Supabase
          </p>
          <a href="#home" className="flex items-center gap-1.5 transition-colors hover:text-signal">
            Back to top <ArrowUp size={12} aria-hidden />
          </a>
        </div>
      </div>
    </footer>
  );
}
