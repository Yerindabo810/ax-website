/** @type {import('tailwindcss').Config} */
const siteFont = ['"DM Sans"', 'system-ui', '-apple-system', 'sans-serif'];

export default {
  content: [
    './resources/views/**/*.blade.php',
    './resources/js/**/*.{js,jsx,ts,tsx}',
  ],
  theme: {
    container: {
      center: true,
      padding: '1.25rem',
      screens: {
        '2xl': '1240px',
      },
    },
    extend: {
      spacing: { 18: '4.5rem', 22: '5.5rem' },
      fontFamily: {
        sans: siteFont,
        display: siteFont,
        editorial: ['"Newsreader"', 'Georgia', 'serif'],
      },
      colors: {
        ax: {
          mist: '#f4f8ff',
          canvas: '#ffffff',
          navy: '#0F172A',
          deep: '#0B1329',
          blue: '#0B4FB8',
          orange: '#F97316',
          emerald: '#10B981',
          campus: '#0F2043',
          amber: '#F59E0B',
        },
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        'accordion-down': {
          from: { height: '0' },
          to: { height: 'var(--radix-accordion-content-height)' },
        },
        'accordion-up': {
          from: { height: 'var(--radix-accordion-content-height)' },
          to: { height: '0' },
        },
      },
      animation: {
        marquee: 'marquee 32s linear infinite',
        'accordion-down': 'accordion-down 0.22s ease-out',
        'accordion-up': 'accordion-up 0.22s ease-out',
      },
    },
  },
  plugins: [],
};
