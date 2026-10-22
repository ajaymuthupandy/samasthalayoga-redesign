import type { ReactNode } from "react";

export type QA = { q: string; a: ReactNode };

function Item({ it, tile }: { it: QA; tile: string }) {
  return (
    <details className={`group ${tile}`}>
      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4">
        <span className="t-h3 text-brand">{it.q}</span>
        <svg viewBox="0 0 14 14" aria-hidden className="h-3.5 w-3.5 shrink-0 text-brand transition-transform group-open:rotate-45">
          <path d="M7 1v12M1 7h12" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      </summary>
      <div className="prose-links px-5 pb-5 text-ink/85 [&_li]:mt-1 [&_p+p]:mt-2 [&_ul]:list-disc [&_ul]:pl-5">{it.a}</div>
    </details>
  );
}

/**
 * Compact two-column accordion of filled tiles. Each column stacks on its own, so opening a
 * question pushes down only its own column instead of leaving a gap beside it.
 */
export default function Faq({ items, tile = "bg-pale" }: { items: QA[]; tile?: string }) {
  const half = Math.ceil(items.length / 2);
  return (
    <div className="grid items-start gap-3 md:grid-cols-2">
      {[items.slice(0, half), items.slice(half)].map((col, i) => (
        <div key={i} className="grid gap-3">
          {col.map((it) => (
            <Item key={it.q} it={it} tile={tile} />
          ))}
        </div>
      ))}
    </div>
  );
}
