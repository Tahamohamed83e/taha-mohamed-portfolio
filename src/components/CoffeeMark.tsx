type CoffeeMarkProps = {
  className?: string;
  tone?: 'ink' | 'paper' | 'clay';
};

export function CoffeeMark({ className = 'h-5 w-5', tone = 'ink' }: CoffeeMarkProps) {
  const stroke = tone === 'paper' ? '#F4F1E8' : tone === 'clay' ? '#B06B4A' : '#1B211C';
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <path
        d="M4.5 9.5h12v4.8a5.2 5.2 0 0 1-5.2 5.2h-1.6a5.2 5.2 0 0 1-5.2-5.2V9.5Z"
        stroke={stroke}
        strokeWidth="1.35"
        strokeLinejoin="round"
      />
      <path d="M16.5 10.7h1.7a2.5 2.5 0 0 1 0 5h-1.7" stroke={stroke} strokeWidth="1.35" strokeLinecap="round" />
      <path d="M8 7.2c0-1.4 1-2.1 1-3.4 1.4 1 1.8 2.4.7 3.4M12 7.2c0-1.4 1-2.1 1-3.4 1.4 1 1.8 2.4.7 3.4" stroke="#87906B" strokeWidth="1.2" strokeLinecap="round" />
      <path d="M3.5 21h15" stroke={stroke} strokeWidth="1.35" strokeLinecap="round" />
    </svg>
  );
}
