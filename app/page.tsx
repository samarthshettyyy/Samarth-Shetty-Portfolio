import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Code2, Download, Mail, UserRound } from "lucide-react";
import { profile, education, skills } from "@/content/profile";
import { experience } from "@/content/experience";
import { projects } from "@/content/projects";
import { certifications, completionLetter } from "@/content/certifications";
import { Section, Tags, DocumentActions } from "@/components/ui";
import { ContactForm, CopyEmail } from "@/components/Contact";
import { publicFile } from "@/lib/files";

const resume = "Samarth_Shetty_Resume.pdf";

export default function Home() {
  return (
    <>
      <div className="relative grid items-center gap-10 py-16 sm:py-24 md:grid-cols-[1fr_280px]">
        <div aria-hidden className="grid-bg pointer-events-none absolute inset-0 -z-10" />
        <div aria-hidden className="aura pointer-events-none absolute -top-10 right-0 -z-10 size-72 rounded-full" />
        <div className="stagger">
          <p className="mb-4 font-mono text-sm text-cyan">{profile.location}</p>
          <h1 className="text-5xl font-semibold tracking-tighter sm:text-6xl">{profile.name}</h1>
          <p className="mt-4 text-lg text-accent">{profile.roles}</p>
          <p className="mt-5 max-w-xl leading-relaxed text-muted">{profile.intro}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a className="btn btn-primary" href="#projects">Explore My Work<ArrowRight size={15} aria-hidden /></a>
            <a className="btn" href={`/documents/${resume}`} download={resume}>Download Resume<Download size={15} aria-hidden /></a>
            <a className="btn" href="#contact">Contact Me</a>
          </div>
          <ul className="mt-8 flex flex-wrap gap-6 text-sm text-muted">
            <li><a className="flex items-center gap-2 hover:text-ink" href={profile.github} target="_blank" rel="noopener me"><Code2 size={17} aria-hidden />GitHub</a></li>
            <li><a className="flex items-center gap-2 hover:text-ink" href={profile.linkedin} target="_blank" rel="noopener me"><UserRound size={17} aria-hidden />LinkedIn</a></li>
            <li><a className="flex items-center gap-2 hover:text-ink" href={`mailto:${profile.email}`}><Mail size={17} aria-hidden />Email</a></li>
          </ul>
        </div>
        <Image src="/images/profile/samarth-shetty.jpg" alt="Portrait of Samarth Shetty" width={900} height={1200} priority sizes="280px"
          className="portrait order-first w-40 rounded-2xl border border-line md:order-none md:w-full" />
      </div>

      <Section id="about" title="About">
        <div className="max-w-2xl space-y-4 leading-relaxed text-muted">{profile.about.map((p) => <p key={p}>{p}</p>)}</div>
      </Section>

      <Section id="experience" title="Experience">
        {experience.map((job) => (
          <div key={job.company} className="relative border-l border-line pl-6 sm:pl-8">
            <span aria-hidden className="absolute -left-[5px] top-2 size-2.5 rounded-full bg-accent" />
            <p className="font-mono text-sm text-cyan">{job.duration}</p>
            <h3 className="mt-2 text-xl font-semibold">{job.role}</h3>
            <p className="text-muted">{job.company}</p>
            <ul className="my-6 max-w-3xl list-disc space-y-2 pl-5 text-muted marker:text-accent">{job.points.map((p) => <li key={p}>{p}</li>)}</ul>
            <Tags items={job.tech} />
            {publicFile(`documents/${completionLetter.file}`) && (
              <div className="mt-6">
                <p className="mb-3 text-sm text-muted">Completion letter dated {completionLetter.date}</p>
                <DocumentActions file={completionLetter.file} view="View Completion Letter" />
              </div>
            )}
          </div>
        ))}
      </Section>

      <Section id="projects" title="Featured projects">
        <div className="grid gap-5 md:grid-cols-2">
          {projects.map((p) => (
            <article key={p.slug} className="card lift group relative flex flex-col gap-4 transition-colors hover:border-accent">
              <p className="font-mono text-xs text-cyan">{p.kind}</p>
              <h3 className="text-xl font-semibold tracking-tight">
                <Link href={`/projects/${p.slug}`} className="after:absolute after:inset-0">{p.name}</Link>
              </h3>
              <p className="text-muted">{p.overview}</p>
              {p.metrics && <p className="font-mono text-sm">Retrieval: {p.metrics.map((m) => `${m.label} ${m.value}`).join(" · ")}</p>}
              <div className="mt-auto"><Tags items={p.tech} /></div>
              <div className="relative z-10 flex flex-wrap items-center gap-4">
                <p aria-hidden className="flex items-center gap-2 text-sm text-accent">View details<ArrowRight size={15} className="transition-transform group-hover:translate-x-1" /></p>
                {p.github && <a className="text-sm text-muted underline-offset-4 hover:text-ink hover:underline" href={p.github} target="_blank" rel="noopener noreferrer">GitHub repository ↗</a>}
              </div>
            </article>
          ))}
        </div>
      </Section>

      <Section id="skills" title="Technical skills">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skills.map(([group, items]) => <div key={group} className="card lift"><h3 className="mb-4 font-medium">{group}</h3><Tags items={items} /></div>)}
        </div>
      </Section>

      <Section id="education" title="Education">
        <div className="card flex flex-wrap justify-between gap-4">
          <div><h3 className="text-lg font-semibold">{education.degree}</h3><p className="text-muted">{education.institution}</p></div>
          <div className="font-mono text-sm sm:text-right"><p className="text-cyan">{education.duration}</p><p>CGPA {education.cgpa}</p></div>
        </div>
      </Section>

      <Section id="certifications" title="Certifications">
        <div className="grid gap-5 md:grid-cols-2">
          {certifications.map((c) => (
            <article key={c.title} className="card flex flex-col gap-3">
              {publicFile(`images/certificates/${c.preview}`) && (
                <Image src={`/images/certificates/${c.preview}`} alt={`${c.title} certificate`} width={1200} height={900} className="h-auto w-full rounded-lg" />
              )}
              <p className="font-mono text-xs text-cyan">{c.issuer} · {c.date}</p>
              <h3 className="text-lg font-semibold">{c.title}</h3>
              <p className="text-sm text-muted">{c.detail}</p>
              <div className="mt-auto flex flex-wrap gap-3 pt-2">
                {publicFile(`documents/${c.file}`) && <DocumentActions file={c.file} view="View" />}
                {c.verify && <a className="btn" href={c.verify} target="_blank" rel="noopener">Verify</a>}
              </div>
            </article>
          ))}
        </div>
      </Section>

      <Section id="resume" title="Resume">
        <div className="mb-5"><DocumentActions file={resume} view="Open in new tab" /></div>
        <object data={`/documents/${resume}#view=FitH`} type="application/pdf" aria-label="Resume PDF" className="hidden h-[900px] w-full rounded-xl border border-line md:block">
          <p className="p-6 text-muted">Your browser cannot show the PDF here. Use the buttons above.</p>
        </object>
        <p className="text-sm text-muted md:hidden">Open the resume in a new tab for the best view on a phone.</p>
      </Section>

      <Section id="contact" title="Contact">
        <div className="grid gap-10 md:grid-cols-2">
          <div className="space-y-4">
            <p className="text-muted">For AI engineering, machine learning, data and software roles.</p>
            <p><a className="break-all text-lg hover:text-accent" href={`mailto:${profile.email}`}>{profile.email}</a></p>
            <CopyEmail email={profile.email} />
            {profile.showPhone && <p><a href={`tel:${profile.phone.replace(/\s/g, "")}`}>{profile.phone}</a></p>}
            <p className="flex gap-5 text-sm text-muted">
              <a className="hover:text-ink" href={profile.github} target="_blank" rel="noopener">GitHub</a>
              <a className="hover:text-ink" href={profile.linkedin} target="_blank" rel="noopener">LinkedIn</a>
            </p>
          </div>
          <ContactForm email={profile.email} />
        </div>
      </Section>
    </>
  );
}
