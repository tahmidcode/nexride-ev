/** @type {import('tailwindcss').Config} */
export default {
  content: ['./app/**/*.{js,jsx}', './components/**/*.{js,jsx}', './lib/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#10191B',
        'ink-deep': '#0A1113',
        panel: '#172426',
        'panel-2': '#1D2E30',
        lime: '#A3F36B',
        'lime-2': '#C8FF9F',
        muted: '#A7B1AE',
        line: '#293536',
      },
      fontFamily: {
        sans: ['var(--font-body)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['var(--font-display)', 'var(--font-body)', 'ui-sans-serif', 'sans-serif'],
      },
      boxShadow: {
        glow: '0 0 45px -10px rgba(163, 243, 107, 0.55)',
        'glow-sm': '0 0 24px -8px rgba(163, 243, 107, 0.5)',
        card: '0 24px 60px -30px rgba(0, 0, 0, 0.85)',
      },
      backgroundImage: {
        'grid-lines':
          'linear-gradient(to right, rgba(255,255,255,0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.045) 1px, transparent 1px)',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        'marquee-reverse': {
          '0%': { transform: 'translateX(-50%)' },
          '100%': { transform: 'translateX(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        'spin-slow': {
          to: { transform: 'rotate(360deg)' },
        },
        'pulse-soft': {
          '0%, 100%': { opacity: '0.5' },
          '50%': { opacity: '1' },
        },
        'scroll-wheel': {
          '0%': { transform: 'translateY(0)', opacity: '0' },
          '35%': { opacity: '1' },
          '100%': { transform: 'translateY(12px)', opacity: '0' },
        },
      },
      animation: {
        marquee: 'marquee 32s linear infinite',
        'marquee-reverse': 'marquee-reverse 38s linear infinite',
        float: 'float 6s ease-in-out infinite',
        'float-delayed': 'float 7s ease-in-out 1.2s infinite',
        'spin-slow': 'spin-slow 26s linear infinite',
        'spin-slower': 'spin-slow 48s linear infinite reverse',
        'pulse-soft': 'pulse-soft 3.2s ease-in-out infinite',
        'scroll-wheel': 'scroll-wheel 1.8s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
