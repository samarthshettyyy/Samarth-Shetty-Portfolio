import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/content/projects";
import { Flow, Tags } from "@/components/ui";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  return p ? { title: p.name, description: p.overview, alternates: { canonical: `/projects/${slug}` } } : {};
}

const List = ({ title, items }: { title: string; items: string[] }) => (
  <section><h2 className="mb-3 text-xl font-semibold">{title}</h2>
    <ul className="list-disc space-y-2 pl-5 text-muted marker:text-accent">{items.map((i) => <li key={i}>{i}</li>)}</ul></section>
);

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  if (!p) notFound();
  return (
    <article className="max-w-3xl space-y-10 py-14">
      <header>
        <Link href="/#projects" className="text-sm text-muted hover:text-ink">← All projects</Link>
        <p className="mt-8 font-mono text-sm text-cyan">{p.kind}</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">{p.name}</h1>
        <p className="mt-4 text-lg text-muted">{p.overview}</p>
        <div className="mt-5 flex flex-wrap gap-3">
          {p.github && <a className="btn" href={p.github} target="_blank" rel="noopener">GitHub repository</a>}
          {p.demo && <a className="btn" href={p.demo} target="_blank" rel="noopener">Live demo</a>}
        </div>
      </header>
      <section><h2 className="mb-3 text-xl font-semibold">Problem</h2><p className="text-muted">{p.problem}</p></section>
      <section><h2 className="mb-4 text-xl font-semibold">Workflow</h2><Flow steps={p.flow} /></section>
      <List title="My contributions" items={p.contributions} />
      <List title="Technical implementation" items={p.implementation} />
      
      {p.screenshots?.map((s) => <Image key={s} src={`/images/projects/${s}`} alt={`${p.name} screenshot`} width={1600} height={900} className="h-auto w-full rounded-xl border border-line" />)}
      <section><h2 className="mb-3 text-xl font-semibold">Technologies</h2><Tags items={p.tech} /></section>
    </article>
  );
}
