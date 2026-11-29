import { photoById } from '../content/photos';
import { site } from '../content/site';
import { PhotoImage } from './PhotoImage';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';

export function BeyondScreen() {
  const naturePhoto = photoById(site.naturePhotoId);
  const lensPhoto = photoById(site.lensPhotoId);

  return (
    <section id="beyond" className="py-24 sm:py-32">
      <div className="container-editorial">
        <SectionHeader
          eyebrow={site.beyond.eyebrow}
          title={site.beyond.title}
          intro={site.beyond.intro}
        />

        <div className="mt-16 grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
          <Reveal>
            <article className="flex h-full flex-col justify-between border border-ink/15 bg-paper-light p-7 sm:p-10">
              <div className="flex items-center gap-4">
                <span className="font-mono text-[0.62rem] uppercase tracking-widestplus text-clay">A — The land</span>
                <span className="h-px flex-1 bg-ink/15" aria-hidden="true" />
              </div>
              <h3 className="mt-10 font-display text-[clamp(2.2rem,4vw,3.6rem)] leading-[1.02] text-forest">
                The land keeps another clock.
              </h3>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-ink-soft">
                Agriculture and nature are part of my life away from the screen. They move on a different schedule —
                slower, seasonal, patient. I don't need to turn that into a title to value what it teaches:
                attention to small changes, and respect for things that grow in their own time.
              </p>
              {naturePhoto && (
                <div className="mt-10">
                  <PhotoImage
                    photo={naturePhoto}
                    sizes="(min-width: 1024px) 46vw, 92vw"
                    className="aspect-[5/3] w-full"
                  />
                  <p className="mt-3 font-mono text-[0.58rem] uppercase tracking-widestplus text-ink-muted">
                    {naturePhoto.caption ?? 'From my collection'}
                  </p>
                </div>
              )}
            </article>
          </Reveal>

          <Reveal delay={0.08}>
            <article className="flex h-full flex-col justify-between bg-forest p-7 text-paper-light sm:p-10">
              <div className="flex items-center gap-4">
                <span className="font-mono text-[0.62rem] uppercase tracking-widestplus text-olive">
                  B — {site.spanish.eyebrow}
                </span>
                <span className="h-px flex-1 bg-paper/20" aria-hidden="true" />
              </div>
              <h3 className="mt-10 font-display text-[clamp(2.2rem,4vw,3.6rem)] leading-[1.02]">
                {site.spanish.title}
              </h3>
              <p className="mt-3 font-mono text-[0.6rem] uppercase tracking-widestplus text-olive">
                {site.spanish.status}
              </p>
              <p className="mt-6 max-w-xl text-sm leading-relaxed text-paper/70 sm:text-base">
                {site.spanish.intro}
              </p>

              <blockquote className="mt-10 border-l-2 border-clay pl-5">
                <p className="font-display text-3xl italic leading-tight sm:text-4xl">{site.spanish.sentence}</p>
                <p className="mt-3 text-xs text-paper/60">{site.spanish.translation}</p>
              </blockquote>

              <dl className="mt-10 grid gap-x-8 gap-y-4 border-t border-paper/20 pt-7 sm:grid-cols-2">
                {site.spanish.vocabulary.map((entry) => (
                  <div key={entry.word} className="flex flex-col">
                    <dt className="font-display text-xl italic text-paper-light">{entry.word}</dt>
                    <dd className="mt-1 font-mono text-[0.6rem] uppercase tracking-wider text-paper/60">
                      {entry.meaning}
                    </dd>
                  </div>
                ))}
              </dl>
            </article>
          </Reveal>
        </div>

        <Reveal delay={0.06}>
          <article className="mt-6 grid gap-8 border border-ink/15 bg-paper-light p-7 sm:p-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
            <div>
              <div className="flex items-center gap-4">
                <span className="font-mono text-[0.62rem] uppercase tracking-widestplus text-clay">C — The camera</span>
                <span className="h-px flex-1 bg-ink/15" aria-hidden="true" />
              </div>
              <h3 className="mt-8 font-display text-3xl leading-tight text-forest sm:text-5xl">
                Learning to see, then learning again.
              </h3>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-ink-soft">
                Photography and code ask for similar things: patience, repetition, and a willingness to be wrong.
                One trains my eye for light; the other trains my eye for assumptions. I like that they keep each
                other honest.
              </p>
            </div>
            {lensPhoto && (
              <PhotoImage
                photo={lensPhoto}
                sizes="(min-width: 1024px) 52vw, 92vw"
                className="aspect-[16/9] w-full lg:aspect-[4/3]"
              />
            )}
          </article>
        </Reveal>
      </div>
    </section>
  );
}
