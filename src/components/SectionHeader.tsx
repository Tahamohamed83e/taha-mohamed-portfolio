import { Reveal } from './Reveal';

type SectionHeaderProps = {
  eyebrow: string;
  title: string;
  intro?: string;
  align?: 'left' | 'center';
  light?: boolean;
};

export function SectionHeader({
  eyebrow,
  title,
  intro,
  align = 'left',
  light = false,
}: SectionHeaderProps) {
  return (
    <Reveal className={align === 'center' ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'}>
      <p className={`eyebrow ${light ? 'text-paper/60' : ''}`}>{eyebrow}</p>
      <h2
        className={`mt-5 font-display text-[clamp(2.6rem,6vw,5rem)] leading-[0.98] ${
          light ? 'text-paper' : 'text-forest'
        }`}
      >
        {title}
      </h2>
      {intro && (
        <p className={`mt-6 text-base leading-relaxed sm:text-lg ${light ? 'text-paper/75' : 'text-ink-soft'}`}>
          {intro}
        </p>
      )}
    </Reveal>
  );
}
