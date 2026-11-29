import { site } from '../content/site';
import { asset } from '../lib/assets';
import { CoffeeMark } from './CoffeeMark';
import { Reveal } from './Reveal';

export function About() {
  return (
    <section id="about" className="border-t border-ink/10 py-24 sm:py-32">
      <div className="container-editorial grid gap-14 lg:grid-cols-[0.82fr_1.18fr] lg:gap-20">
        <Reveal className="lg:sticky lg:top-28 lg:self-start">
          <p className="eyebrow">{site.about.eyebrow}</p>
          <h2 className="mt-5 font-display text-[clamp(2.8rem,5.6vw,5.2rem)] leading-[0.98] text-forest">
            {site.about.title}
          </h2>
          <div className="relative mt-10 max-w-sm">
            <div className="aspect-[4/5] w-full overflow-hidden bg-paper-deep">
              <img
                src={asset(site.portrait.src)}
                alt={site.portrait.alt}
                width={640}
                height={640}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover object-[center_18%]"
              />
            </div>
            <div className="absolute -bottom-5 -right-5 bg-forest px-5 py-4 text-paper-light">
              <p className="font-display text-lg italic leading-tight">{site.name}</p>
              <p className="mt-2 font-mono text-[0.55rem] uppercase tracking-widestplus text-paper/60">
                Beni Suef · Computer Science
              </p>
            </div>
          </div>
        </Reveal>

        <div className="space-y-7 pt-2 sm:space-y-9">
          {site.about.paragraphs.map((paragraph, index) => (
            <Reveal key={paragraph.slice(0, 24)} delay={index * 0.06}>
              <p className={`leading-[1.85] text-ink-soft ${index === 0 ? 'text-lg text-ink sm:text-xl' : 'text-base sm:text-lg'}`}>
                {paragraph}
              </p>
            </Reveal>
          ))}

          <Reveal delay={0.2}>
            <dl className="mt-12 grid gap-px border-t border-ink/15 bg-ink/10 sm:grid-cols-3">
              {site.about.facts.map((fact) => (
                <div key={fact.label} className="bg-paper px-1 py-6 sm:px-5">
                  <dt className="eyebrow">{fact.label}</dt>
                  <dd className="mt-3 text-sm leading-snug text-forest sm:text-base">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>

          <Reveal delay={0.26}>
            <div className="mt-10 flex items-start gap-4 border-l-2 border-clay/60 pl-5">
              <CoffeeMark className="mt-1 h-6 w-6 shrink-0" tone="clay" />
              <p className="font-display text-xl italic leading-snug text-forest sm:text-2xl">
                Most good questions arrive with a cup of coffee.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
