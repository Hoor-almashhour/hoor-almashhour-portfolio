import { Fragment, type ReactNode } from "react";

/**
 * Tiny, dependency-free syntax tinting for TS/SQL snippets.
 * Colours comments, strings, keywords and numbers — enough for a showcase.
 */
const TOKEN =
  /(\/\/.*$|--.*$)|("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|`(?:[^`\\]|\\.)*`)|\b(export|async|function|const|let|await|return|if|throw|new|import|from|for|try|catch|type|create|table|index|on|alter|enable|row|level|security|policy|using|references|primary|key|not|null|default|check|cascade|delete|select|between|and)\b|\b(\d+)\b/gm;

export function CodeBlock({ code }: { code: string }) {
  const lines = code.split("\n");
  return (
    <pre className="overflow-x-auto font-mono text-[12.5px] leading-6">
      <code>
        {lines.map((line, i) => (
          <span key={i} className="block">
            <span aria-hidden className="mr-4 inline-block w-6 text-right text-dim/60 select-none">
              {i + 1}
            </span>
            {tint(line)}
          </span>
        ))}
      </code>
    </pre>
  );
}

function tint(line: string) {
  const out: ReactNode[] = [];
  let last = 0;
  for (const m of line.matchAll(TOKEN)) {
    const start = m.index ?? 0;
    if (start > last) out.push(line.slice(last, start));
    const [text, comment, str, kw, num] = m;
    const cls = comment
      ? "text-dim italic"
      : str
        ? "text-amber"
        : kw
          ? "text-signal"
          : num
            ? "text-[#8fb8ff]"
            : "";
    out.push(
      <span key={start} className={cls}>
        {text}
      </span>,
    );
    last = start + text.length;
  }
  if (last < line.length) out.push(line.slice(last));
  return out.length ? out.map((n, i) => <Fragment key={i}>{n}</Fragment>) : " ";
}
