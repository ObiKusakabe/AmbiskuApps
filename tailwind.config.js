/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{vue,js,ts,jsx,tsx}'],
  corePlugins: {
    preflight: false,
  },
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      colors: {
        ambis: {
          canvas: 'var(--ambis-canvas)',
          surface: 'var(--ambis-surface)',
          ink: 'var(--ambis-ink)',
          muted: 'var(--ambis-muted)',
          'muted-hero': 'var(--ambis-muted-hero)',
          track: 'var(--ambis-track)',
          'hero-bg': 'var(--ambis-hero-bg)',
          'hero-soft': 'var(--ambis-hero-soft)',
          'fab-bg': 'var(--ambis-fab-bg)',
          'pill-lime': 'var(--ambis-pill-lime)',
          'cta-purple': 'var(--ambis-cta-purple)',
          danger: 'var(--ambis-danger)',
          'course-1-accent': 'var(--course-1-accent)',
          'course-2-accent': 'var(--course-2-accent)',
          'course-3-accent': 'var(--course-3-accent)',
          'course-4-accent': 'var(--course-4-accent)',
          'course-1-surface': 'var(--course-1-surface)',
          'course-2-surface': 'var(--course-2-surface)',
          'course-3-surface': 'var(--course-3-surface)',
          'course-4-surface': 'var(--course-4-surface)',
        },
      },
      borderRadius: {
        hero: '24px',
        card: '20px',
        pill: '999px',
      },
      boxShadow: {
        neo: '2px 2px 0px #18181B',
      },
    },
  },
  plugins: [],
};
