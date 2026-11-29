import { site } from '../content/site';
import { CoffeeMark } from './CoffeeMark';
import { Reveal } from './Reveal';

export function Contact() {
  return (
    <section id="contact" className="bg-forest text-paper-light">
      <div className="container-editorial py-24 sm:py-32">
        <Reveal>
          <p className="font-mono text-[0.62rem] uppercase tracking-widestplus text-olive">
            {site.contact.eyebrow}
          </p>
          <h2 className="mt-6 max-w-4xl font-display text-[clamp(2.8rem,7vw,6rem)] leading-[0.98]">
            {site.contact.title}
          </h2>
          <p className="mt-7 max-w-2xl text-base leading-relaxed text-paper/70 sm:text-lg">
            {site.contact.message}
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <ul className="mt-14 grid gap-px border-t border-paper/20 bg-paper/10 sm:grid-cols-2">
            <li className="bg-forest">
              <a
                href={site.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-full items-center justify-between gap-4 py-8 pr-6"
              >
                <span>
                  <span className="eyebrow !text-paper/45">Code & projects</span>
                  <span className="mt-3 block font-display text-3xl transition-colors group-hover:text-clay sm:text-4xl">
                    GitHub
                  </span>
                </span>
                <span aria-hidden="true" className="text-3xl text-olive transition-transform group-hover:translate-x-1 group-hover:-translate-y-1">
                  ↗
                </span>
              </a>
            </li>
            <li className="bg-forest sm:border-l sm:border-paper/20 sm:pl-10">
              <a
                href={site.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-full items-center justify-between gap-4 py-8"
              >
                <span>
                  <span className="eyebrow !text-paper/45">Professional profile</span>
                  <span className="mt-3 block font-display text-3xl transition-colors group-hover:text-clay sm:text-4xl">
                    LinkedIn
                  </span>
                </span>
                <span aria-hidden="true" className="text-3xl text-olive transition-transform group-hover:translate-x-1 group-hover:-translate-y-1">
                  ↗
                </span>
              </a>
            </li>
          </ul>
        </Reveal>

        {site.email && (
          <a href={`mailto:${site.email}`} className="link-underline mt-8 inline-block text-paper/80">
            {site.email}
          </a>
        )}
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="bg-forest-deep text-paper/55">
      <div className="container-editorial flex flex-col gap-5 py-8 text-xs sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <CoffeeMark className="h-5 w-5" tone="paper" />
          <span>{site.name} — Between code, soil, and stories.</span>
        </div>
        <div className="flex items-center gap-6">
          <span className="font-mono text-[0.58rem] uppercase tracking-widestplus">Built with curiosity</span>
          <a href="#top" className="link-underline font-mono text-[0.58rem] uppercase tracking-widestplus hover:text-paper">
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
