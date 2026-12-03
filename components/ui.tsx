import { Download, ExternalLink } from "lucide-react";
import { Reveal } from "./Reveal";

export function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="border-t border-line py-20 sm:py-28">
      <Reveal>
        <h2 id={`${id}-title`} className="mb-10 text-2xl font-semibold tracking-tight sm:text-3xl">{title}</h2>
        {children}
      </Reveal>
    </section>
  );
}
export const Tags = ({ items }: { items: string[] }) => (
  <ul className="flex flex-wrap gap-2">
    {items.map((t) => <li key={t} className="rounded-md border border-line px-2.5 py-1 font-mono text-xs text-muted">{t}</li>)}
  </ul>
);
export function DocumentActions({ file, view }: { file: string; view: string }) {
  const href = `/documents/${file}`;
  return (
    <div className="flex flex-wrap gap-3">
      <a className="btn" href={href} target="_blank" rel="noopener">{view}<ExternalLink size={15} aria-hidden /></a>
      <a className="btn" href={href} download={file}>Download<Download size={15} aria-hidden /></a>
    </div>
  );
}
export const Flow = ({ steps }: { steps: string[] }) => (
  <ol aria-label="Workflow" className="flex flex-col items-stretch gap-1 md:flex-row md:flex-wrap md:items-center md:gap-2">
    {steps.map((s, i) => (
      <li key={s} className="contents">
        {i > 0 && <span aria-hidden className="rotate-90 self-center text-cyan md:rotate-0">→</span>}
        <span style={{ animationDelay: `${i * 0.5}s` }} className="node rounded-lg border border-line bg-card px-3 py-2 text-center text-sm">{s}</span>
      </li>
    ))}
  </ol>
);
