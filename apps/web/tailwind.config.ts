import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './lib/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        // Confidence bands
        rumor: '#94a3b8',      // slate-400
        probable: '#f59e0b',   // amber-500
        confirmed: '#10b981',  // emerald-500
        // Severity
        low: '#64748b',        // slate-500
        med: '#eab308',        // yellow-500
        high: '#f97316',       // orange-500
        critical: '#dc2626',   // red-600
        // Graphite neutrals. Every page is built from Tailwind's slate, so overriding it
        // here re-themes all surfaces and text. Roles: 100 primary text, 400 secondary,
        // 500 muted, 700/800 borders and raised, 900 card, 950 deepest.
        slate: {
          50: '#fafafa',
          100: '#ededed',
          200: '#dcdcde',
          300: '#c2c2c6',
          400: '#a1a1a6',
          500: '#85858b',
          600: '#5f5f65',
          700: '#3a3a3e',
          800: '#2a2a2d',
          900: '#19191b',
          950: '#0f0f10',
        },
        // The one accent: pitch green
        pitch: {
          50: '#ecfdf5',
          300: '#6ee7b7',
          400: '#34d399',
          500: '#10b981',
          600: '#059669',
          900: '#064e3b',
          950: '#022c22',
        },
        gold: {
          300: '#fcd34d',
          400: '#fbbf24',
          500: '#f59e0b',
        },
        night: {
          800: '#232325',
          900: '#19191b',
          950: '#141415',
        },
      },
      fontFamily: {
        display: ['var(--font-display)', 'Impact', 'Arial Narrow', 'sans-serif'],
        sans: ['var(--font-body)', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
    },
  },
  plugins: [],
};

export default config;
