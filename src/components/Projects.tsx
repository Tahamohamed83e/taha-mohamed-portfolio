import type { Project } from '../content/site';
import { site } from '../content/site';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';

function ProjectLink({ url }: { url: string }) {
  const label = url.replace('https://github.com/', 'github.com/');
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="link-underline inline-flex items-center gap-2 font-mono text-[0.65rem] uppercase tracking-widestplus"
    >
      {label} <span aria-hidden="true">↗</span>
    </a>
  );
}

function CaseStudy({ project, light = false }: { project: Project; light?: boolean }) {
  return (
    <details className={`group mt-8 border-t pt-5 ${light ? 'border-paper/20 text-paper-light' : 'border-ink/15'}`}>
      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-mono text-[0.64rem] uppercase tracking-widestplus">
        <span>Open the case study</span>
        <span aria-hidden="true" className="transition-transform duration-300 group-open:rotate-45">+</span>
      </summary>
      <div className={`mt-6 space-y-6 text-sm leading-relaxed ${light ? 'text-paper/70' : 'text-ink-soft'}`}>
        <div>
          <p className={`eyebrow ${light ? 'text-paper/60' : ''}`}>Problem</p>
          <p className="mt-2">{project.problem}</p>
        </div>
        <div>
          <p className={`eyebrow ${light ? 'text-paper/60' : ''}`}>Approach</p>
          <p className="mt-2">{project.solution}</p>
        </div>
        <div>
          <p className={`eyebrow ${light ? 'text-paper/60' : ''}`}>Technical notes</p>
          <ul className="mt-3 space-y-2">
            {project.highlights.map((highlight) => (
              <li key={highlight} className="flex gap-3">
                <span aria-hidden="true" className={light ? 'text-olive' : 'text-clay'}>—</span>
                <span>{highlight}</span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className={`eyebrow ${light ? 'text-paper/60' : ''}`}>What I learned</p>
          <p className="mt-2">{project.learned}</p>
        </div>
        {project.note && <p className={`italic ${light ? 'text-paper/55' : 'text-ink-muted'}`}>{project.note}</p>}
      </div>
    </details>
  );
}

function FeaturedProject({ project }: { project: Project }) {
  return (
    <Reveal>
      <article className="grid gap-10 bg-forest p-7 text-paper-light sm:p-10 lg:grid-cols-[1fr_1fr] lg:gap-16 lg:p-14">
        <div>
          <div className="flex items-center gap-4">
            <span className="font-display text-5xl leading-none text-paper/60">{project.number}</span>
            <span className="h-px w-12 bg-olive" aria-hidden="true" />
            <p className="font-mono text-[0.62rem] uppercase tracking-widestplus text-paper/60">
              {project.category} · {project.year}
            </p>
          </div>
          <h3 className="mt-8 font-display text-[clamp(2.2rem,4vw,3.8rem)] leading-[1.02]">
            {project.title}
          </h3>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-paper/75">{project.summary}</p>
          <div className="mt-8 flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <span key={tech} className="border border-paper/20 px-3 py-1.5 font-mono text-[0.62rem] text-paper/70">
                {tech}
              </span>
            ))}
          </div>
          <div className="mt-8 text-olive">
            <ProjectLink url={project.url} />
          </div>
        </div>
        <div className="lg:border-l lg:border-paper/15 lg:pl-14">
          <p className="font-mono text-[0.62rem] uppercase tracking-widestplus text-paper/60">The idea</p>
          <p className="mt-4 font-display text-2xl italic leading-snug text-paper-light sm:text-3xl">
            “No result is claimed unless a script recorded it.”
          </p>
          <p className="mt-6 text-sm leading-relaxed text-paper/70">
            A line from the repository's own documentation — it explains how I approached the whole project.
          </p>
          <CaseStudy project={project} light />
        </div>
      </article>
    </Reveal>
  );
}

function CompactProject({ project, index }: { project: Project; index: number }) {
  return (
    <Reveal delay={index * 0.06}>
      <article className="flex h-full flex-col border border-ink/15 bg-paper-light p-6 transition-colors hover:border-clay/50 sm:p-8">
        <div className="flex items-baseline justify-between gap-4">
          <span className="font-display text-3xl text-ink-muted">{project.number}</span>
          <p className="font-mono text-[0.58rem] uppercase tracking-widestplus text-ink-muted">
            {project.category} · {project.year}
          </p>
        </div>
        <h3 className="mt-6 font-display text-3xl leading-tight text-forest">{project.title}</h3>
        <p className="mt-4 text-sm leading-relaxed text-ink-soft">{project.summary}</p>
        <ul className="mt-6 flex flex-wrap gap-1.5">
          {project.technologies.slice(0, 5).map((tech) => (
            <li key={tech} className="bg-paper-deep px-2.5 py-1 font-mono text-[0.58rem] text-ink-soft">
              {tech}
            </li>
          ))}
        </ul>
        <div className="mt-auto pt-8 text-clay">
          <ProjectLink url={project.url} />
        </div>
        <CaseStudy project={project} />
      </article>
    </Reveal>
  );
}

export function Projects() {
  const featured = site.projects.items.find((project) => project.featured);
  const rest = site.projects.items.filter((project) => !project.featured);

  return (
    <section id="work" className="py-24 sm:py-32">
      <div className="container-editorial">
        <SectionHeader
          eyebrow={site.projects.eyebrow}
          title={site.projects.title}
          intro={site.projects.intro}
        />
        <div className="mt-14 space-y-6">
          {featured && <FeaturedProject project={featured} />}
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {rest.map((project, index) => (
              <CompactProject key={project.id} project={project} index={index} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
