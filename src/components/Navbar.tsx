import { useEffect, useState } from 'react';
import { site } from '../content/site';
import { CoffeeMark } from './CoffeeMark';

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(100, (window.scrollY / max) * 100) : 0);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-ink/10 bg-paper/95 backdrop-blur-[2px]">
      <nav className="container-editorial flex h-[4.5rem] items-center justify-between gap-6" aria-label="Main navigation">
        <a href="#top" className="group flex shrink-0 items-center gap-3" aria-label="Taha Mohamed / portfolio — back to top">
          <span className="flex h-9 w-9 items-center justify-center rounded-full border border-forest/25 transition-colors group-hover:border-clay">
            <CoffeeMark className="h-5 w-5" />
          </span>
          <span className="text-sm font-semibold tracking-tight text-forest">
            {site.name}
            <span className="ml-2 hidden font-mono text-[0.6rem] font-normal uppercase tracking-widestplus text-ink-muted sm:inline">
              / portfolio
            </span>
          </span>
        </a>

        <ul className="hidden items-center gap-8 lg:flex">
          {site.navigation.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="link-underline font-mono text-[0.66rem] uppercase tracking-widestplus text-ink-soft hover:text-clay"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href={site.github}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden shrink-0 items-center gap-2 border border-forest/25 px-4 py-2 font-mono text-[0.62rem] uppercase tracking-widestplus text-forest transition-colors hover:border-clay hover:text-clay lg:inline-flex"
        >
          GitHub
          <span aria-hidden="true">↗</span>
        </a>

        <button
          type="button"
          className="flex h-10 w-10 items-center justify-center border border-forest/25 text-forest lg:hidden"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span className="relative block h-3 w-5">
            <span
              className={`absolute left-0 top-0 h-px w-full bg-current transition-transform duration-300 ${menuOpen ? 'translate-y-[6px] rotate-45' : ''}`}
            />
            <span
              className={`absolute bottom-0 left-0 h-px w-full bg-current transition-transform duration-300 ${menuOpen ? '-translate-y-[5px] -rotate-45' : ''}`}
            />
          </span>
        </button>
      </nav>

      {menuOpen && (
        <div id="mobile-menu" className="border-t border-ink/10 bg-paper lg:hidden">
          <ul className="container-editorial flex flex-col py-4">
            {site.navigation.map((link) => (
              <li key={link.href} className="border-b border-ink/10 last:border-0">
                <a
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="block py-4 font-display text-2xl text-forest"
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li className="pt-4">
              <a
                href={site.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widestplus text-clay"
              >
                GitHub <span aria-hidden="true">↗</span>
              </a>
            </li>
          </ul>
        </div>
      )}

      <div
        className="h-px bg-clay transition-[width] duration-150 ease-linear"
        style={{ width: `${progress}%` }}
        aria-hidden="true"
      />
    </header>
  );
}
