/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        paper: {
          DEFAULT: '#F4F1E8',
          deep: '#EAE5D8',
          light: '#FBF9F4',
        },
        ink: {
          DEFAULT: '#1B211C',
          soft: '#3A4239',
          muted: '#5C645A',
        },
        forest: {
          DEFAULT: '#183329',
          deep: '#0F221B',
          light: '#2C4B3D',
        },
        coffee: {
          DEFAULT: '#5A3B27',
          light: '#8A6A50',
          dark: '#2E1E15',
        },
        olive: '#A3AE80',
        clay: '#965233',
      },
      fontFamily: {
        display: ['Instrument Serif', 'Georgia', 'serif'],
        sans: ['DM Sans Variable', 'DM Sans', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono Variable', 'monospace'],
      },
      maxWidth: {
        editorial: '1240px',
      },
      letterSpacing: {
        widestplus: '0.22em',
      },
      transitionTimingFunction: {
        organic: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(18px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'slow-drift': {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.9s cubic-bezier(0.22, 1, 0.36, 1) both',
        'slow-drift': 'slow-drift 9s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
