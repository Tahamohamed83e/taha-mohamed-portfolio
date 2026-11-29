import { site } from '../content/site';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';

export function TechnicalUniverse() {
  return (
    <section id="stack" className="bg-paper-deep/60 py-24 sm:py-32">
      <div className="container-editorial">
        <SectionHeader
          eyebrow={site.skills.eyebrow}
          title={site.skills.title}
          intro={site.skills.intro}
        />

        <div className="mt-14 grid gap-px bg-ink/10 sm:grid-cols-2 lg:grid-cols-3">
          {site.skills.groups.map((group, index) => (
            <Reveal key={group.title} delay={index * 0.05} className="bg-paper p-6 sm:p-8">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-mono text-[0.6rem] uppercase tracking-widestplus text-clay">
                    {String(index + 1).padStart(2, '0')}
                  </p>
                  <h3 className="mt-4 font-display text-3xl leading-none text-forest">{group.title}</h3>
                </div>
                <span className="mt-1 h-6 w-6 shrink-0 rounded-full border border-olive/50" aria-hidden="true" />
              </div>
              <p className="mt-4 text-sm italic text-ink-muted">{group.caption}</p>
              <ul className="mt-7 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="border border-ink/15 px-3 py-1.5 font-mono text-[0.64rem] tracking-tight text-ink-soft"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <p className="mt-8 max-w-2xl font-mono text-[0.65rem] uppercase leading-relaxed tracking-widestplus text-ink-muted">
            No skill bars here. What you see is what appears in the public work or is explicitly in progress.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
