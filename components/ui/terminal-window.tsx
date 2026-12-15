import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type TerminalWindowProps = {
  title: string;
  children: ReactNode;
  className?: string;
  bodyClassName?: string;
  /** Right-aligned status text in the title bar. */
  status?: ReactNode;
};

/** Panel styled like a terminal/editor window. */
export function TerminalWindow({ title, children, className, bodyClassName, status }: TerminalWindowProps) {
  return (
    <div
      className={cn(
        "overflow-hidden rounded-lg border border-line bg-panel/80 shadow-panel backdrop-blur-sm light:bg-panel/90",
        className,
      )}
    >
      <div className="flex items-center gap-3 border-b border-line bg-panel-2/70 px-4 py-2.5">
        <span aria-hidden className="flex gap-1.5">
          <span className="size-2.5 rounded-full bg-line-strong" />
          <span className="size-2.5 rounded-full bg-line-strong" />
          <span className="size-2.5 rounded-full bg-signal/70" />
        </span>
        <span dir="ltr" className="truncate font-mono text-xs text-dim">{title}</span>
        {status && <span className="ms-auto shrink-0 font-mono text-[11px] text-dim">{status}</span>}
      </div>
      <div className={cn("p-5 sm:p-6", bodyClassName)}>{children}</div>
    </div>
  );
}
