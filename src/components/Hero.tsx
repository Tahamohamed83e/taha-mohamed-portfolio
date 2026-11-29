import { motion, useReducedMotion } from 'framer-motion';
import { heroPhotos } from '../content/photos';
import { asset } from '../lib/assets';
import { site } from '../content/site';
import { CoffeeMark } from './CoffeeMark';
import { PhotoImage } from './PhotoImage';

export function Hero() {
  const reduceMotion = useReducedMotion();
  const main = heroPhotos[0];
  const secondary = heroPhotos[1];
  const rise = (delay: number) => ({
    initial: reduceMotion ? false : { opacity: 0, y: 28 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.85, delay, ease: [0.22, 1, 0.36, 1] as const },
  });

  return (
    <section id="top" className="relative overflow-hidden">
      <div className="container-editorial grid items-center gap-14 pb-20 pt-16 lg:grid-cols-[1.06fr_0.94fr] lg:gap-16 lg:pb-28 lg:pt-24">
        <div className="relative z-10">
          <motion.div {...rise(0.05)}>
            <div className="flex items-center gap-3">
              <a href="#about" className="shrink-0 rounded-full border border-forest/20 p-0.5 transition-colors hover:border-clay" aria-label="About Taha Mohamed">
                <img
                  src={asset(site.portrait.src)}
                  alt={site.portrait.alt}
                  width={48}
                  height={48}
                  loading="eager"
                  decoding="async"
                  className="h-10 w-10 rounded-full object-cover sm:h-12 sm:w-12"
                />
              </a>
              <span className="h-px w-10 bg-clay" aria-hidden="true" />
              <p className="eyebrow">{site.hero.eyebrow}</p>
            </div>
          </motion.div>

          <motion.h1 {...rise(0.12)} className="mt-8 font-display text-[clamp(3.4rem,8.4vw,7.6rem)] leading-[0.9] tracking-[-0.02em] text-forest">
            {site.hero.titleTop}
            <br />
            {site.hero.titleMiddle}{' '}
            <span className="serif-italic text-clay">{site.hero.titleEmphasis}</span>
          </motion.h1>

          <motion.p {...rise(0.2)} className="mt-8 max-w-xl text-base leading-relaxed text-ink-soft sm:text-lg">
            {site.hero.intro}
          </motion.p>

          <motion.div {...rise(0.28)} className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
            <a
              href={site.hero.primaryCta.href}
              className="group inline-flex items-center gap-3 bg-forest px-6 py-4 text-xs font-semibold uppercase tracking-widestplus text-paper-light transition-colors hover:bg-clay"
            >
              {site.hero.primaryCta.label}
              <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span>
            </a>
            <a
              href={site.hero.secondaryCta.href}
              className="link-underline inline-flex items-center gap-2 border-b border-ink/30 pb-1 font-mono text-[0.68rem] uppercase tracking-widestplus text-forest"
            >
              {site.hero.secondaryCta.label} <span aria-hidden="true">↗</span>
            </a>
          </motion.div>

          <motion.div {...rise(0.36)} className="mt-14 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-ink/15 pt-6">
            <a href={site.github} target="_blank" rel="noopener noreferrer" className="link-underline font-mono text-[0.65rem] uppercase tracking-widestplus text-ink-soft hover:text-clay">
              GitHub ↗
            </a>
            <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className="link-underline font-mono text-[0.65rem] uppercase tracking-widestplus text-ink-soft hover:text-clay">
              LinkedIn ↗
            </a>
            <span className="inline-flex items-center gap-2 font-mono text-[0.65rem] uppercase tracking-widestplus text-ink-muted">
              <CoffeeMark className="h-4 w-4" tone="clay" />
              Coffee nearby
            </span>
          </motion.div>
        </div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, scale: 0.97, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1.1, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-[520px] lg:ml-auto"
        >
          {/* Organic frame: a quiet nod to growth rather than a decorative shape. */}
          <div className="absolute -left-4 -top-4 h-24 w-24 rounded-tl-[6rem] border-l border-t border-olive/60 sm:-left-8 sm:-top-8 sm:h-36 sm:w-36" aria-hidden="true" />
          <div className="absolute -bottom-5 -right-5 h-28 w-28 rounded-br-[6rem] border-b border-r border-clay/50 sm:-bottom-8 sm:-right-8 sm:h-40 sm:w-40" aria-hidden="true" />

          {main && (
            <PhotoImage
              photo={main}
              sizes="(min-width: 1024px) 46vw, 92vw"
              priority
              className="aspect-[4/3] w-full shadow-[0_28px_70px_-45px_rgba(15,34,27,0.65)]"
              imageClassName="transition-transform duration-[1.4s] ease-organic hover:scale-[1.02]"
            />
          )}

          {secondary && (
            <div className="absolute -bottom-10 -left-2 w-32 border-[6px] border-paper bg-paper shadow-xl sm:-left-12 sm:w-48 sm:border-[8px]">
              <PhotoImage photo={secondary} sizes="180px" className="aspect-square w-full" />
              <p className="px-2 py-2 font-mono text-[0.55rem] uppercase tracking-widestplus text-ink-muted sm:px-3 sm:py-3">
                Field notes / 01
              </p>
            </div>
          )}

          <div className="absolute -right-1 top-8 flex -rotate-90 items-center gap-2 font-mono text-[0.55rem] uppercase tracking-widestplus text-ink-muted sm:-right-8" aria-hidden="true">
            <span>Scroll to wander</span>
            <span className="h-px w-8 bg-ink-muted/60" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
