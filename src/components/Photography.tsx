import { useCallback, useState } from 'react';
import { galleryPhotos, photoCategories, type Photo } from '../content/photos';
import { site } from '../content/site';
import { Lightbox } from './Lightbox';
import { PhotoImage } from './PhotoImage';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';

function ratioClass(photo: Photo) {
  if (photo.id === 'HXerU_6W0AAdI-P') return 'aspect-[9/16]';
  if (photo.orientation === 'landscape') return 'aspect-[4/3]';
  if (photo.orientation === 'square') return 'aspect-square';
  return 'aspect-[4/5]';
}

export function Photography() {
  const [category, setCategory] = useState('All');
  const [index, setIndex] = useState(0);
  const [open, setOpen] = useState(false);

  const visible = category === 'All' ? galleryPhotos : galleryPhotos.filter((photo) => photo.category === category);
  const feature = galleryPhotos.find((photo) => photo.id === 'HXerU_6XQAAHz2e') ?? galleryPhotos[0];
  const navigate = useCallback((nextIndex: number) => setIndex(nextIndex), []);

  return (
    <section id="photography" className="border-y border-ink/10 bg-paper-deep/40 py-24 sm:py-32">
      <div className="container-editorial">
        <SectionHeader
          eyebrow={site.photography.eyebrow}
          title={site.photography.title}
          intro={site.photography.intro}
        />

        {feature && (
          <Reveal className="mt-14">
            <button
              type="button"
              onClick={() => {
                setIndex(galleryPhotos.indexOf(feature));
                setOpen(true);
              }}
              className="group relative block w-full overflow-hidden text-left"
            >
              <PhotoImage
                photo={feature}
                sizes="100vw"
                className="aspect-[16/9] w-full sm:aspect-[2.2/1]"
                imageClassName="transition-transform duration-[1.2s] ease-organic group-hover:scale-[1.015]"
              />
              <span className="absolute inset-0 bg-forest/35 transition-opacity duration-500 group-hover:bg-forest/25" aria-hidden="true" />
              <span className="absolute inset-x-0 bottom-0 flex flex-col gap-3 p-6 sm:p-10">
                <span className="eyebrow !text-paper/70">Featured frame / 01</span>
                <span className="max-w-2xl font-display text-2xl italic leading-snug text-paper-light sm:text-4xl">
                  “Looking twice is a habit worth keeping.”
                </span>
              </span>
            </button>
          </Reveal>
        )}

        <Reveal delay={0.06}>
          <div className="mt-12 flex flex-wrap items-center justify-between gap-5 border-b border-ink/15 pb-5">
            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter photographs by tone">
              {photoCategories.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => {
                    setCategory(item);
                    setOpen(false);
                  }}
                  aria-pressed={category === item}
                  className={`border px-3 py-2 font-mono text-[0.6rem] uppercase tracking-widestplus transition-colors ${
                    category === item
                      ? 'border-forest bg-forest text-paper-light'
                      : 'border-ink/20 text-ink-soft hover:border-clay hover:text-clay'
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
            <p className="font-mono text-[0.6rem] uppercase tracking-widestplus text-ink-muted">
              {visible.length} frame{visible.length === 1 ? '' : 's'}
            </p>
          </div>
        </Reveal>

        <div className="mt-8 columns-1 gap-5 sm:columns-2 lg:columns-3">
          {visible.map((photo, i) => {
            const position = galleryPhotos.indexOf(photo);
            return (
              <Reveal key={photo.id} delay={(i % 3) * 0.04} className="mb-5 break-inside-avoid">
                <figure className="group">
                  <button
                    type="button"
                    onClick={() => {
                      setIndex(position);
                      setOpen(true);
                    }}
                    className="block w-full text-left"
                    aria-label={`Open full-screen preview: ${photo.caption ?? photo.alt}`}
                  >
                    <PhotoImage
                      photo={photo}
                      sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                      className={`w-full ${ratioClass(photo)}`}
                      imageClassName="transition-transform duration-[1.1s] ease-organic group-hover:scale-[1.025]"
                    />
                  </button>
                  <figcaption className="mt-3 flex gap-3">
                    <span className="pt-0.5 font-mono text-[0.58rem] text-clay">
                      {String(position + 1).padStart(2, '0')}
                    </span>
                    <span className="text-xs leading-relaxed text-ink-muted">
                      {photo.caption ?? 'From my personal collection'}
                      {photo.category && (
                        <span className="ml-2 font-mono text-[0.55rem] uppercase tracking-widestplus text-ink-muted/70">
                          / {photo.category}
                        </span>
                      )}
                    </span>
                  </figcaption>
                </figure>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={0.1}>
          <p className="mt-10 font-mono text-[0.62rem] uppercase leading-relaxed tracking-widestplus text-ink-muted">
            {site.photography.note}
          </p>
        </Reveal>
      </div>

      <Lightbox photos={galleryPhotos} index={index} open={open} onClose={() => setOpen(false)} onNavigate={navigate} />
    </section>
  );
}
