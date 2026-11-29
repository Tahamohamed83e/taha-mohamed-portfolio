import { site } from '../content/site';
import { CoffeeMark } from './CoffeeMark';
import { Reveal } from './Reveal';

export function CoffeeCorner() {
  return (
    <section id="coffee" className="bg-coffee-dark text-paper-light">
      <div className="container-editorial grid gap-10 py-16 sm:py-24 lg:grid-cols-[0.55fr_1.45fr] lg:items-center lg:gap-16">
        <Reveal className="flex items-center gap-5">
          <CoffeeMark className="h-12 w-12 shrink-0" tone="paper" />
          <p className="font-mono text-[0.62rem] uppercase leading-relaxed tracking-widestplus text-paper/50">
            {site.coffee.eyebrow}
          </p>
        </Reveal>
        <Reveal delay={0.08}>
          <h2 className="font-display text-[clamp(2.5rem,5.5vw,4.8rem)] leading-[1.02]">
            <span className="serif-italic text-[#E5C9A8]">{site.coffee.title}</span>
          </h2>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-paper/70 sm:text-lg">
            {site.coffee.line}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
