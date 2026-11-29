import { site } from '../content/site';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';

export function CurrentlyExploring() {
  return (
    <section id="exploring" className="border-t border-ink/10 py-24 sm:py-32">
      <div className="container-editorial grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
        <SectionHeader eyebrow={site.exploring.eyebrow} title={site.exploring.title} />
        <Reveal>
          <ul className="border-t border-ink/15">
            {site.exploring.items.map((item, index) => (
              <li key={item} className="group flex items-center gap-5 border-b border-ink/15 py-5">
                <span className="font-mono text-[0.6rem] text-clay">{String(index + 1).padStart(2, '0')}</span>
                <span className="font-display text-2xl leading-tight text-forest transition-transform duration-300 group-hover:translate-x-1 sm:text-3xl">
                  {item}
                </span>
                <span className="ml-auto h-1.5 w-1.5 shrink-0 rounded-full bg-olive" aria-hidden="true" />
              </li>
            ))}
          </ul>
          <p className="mt-6 font-mono text-[0.6rem] uppercase tracking-widestplus text-ink-muted">
            A living list — unfinished by design.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
