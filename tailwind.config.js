/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-body)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        body: ['var(--font-body)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['var(--font-display)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        ui: ['var(--font-ui)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        rubik: ['var(--font-body)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        hero: ['clamp(2.125rem, 5.5vw, 3.5rem)', { lineHeight: '1.1', letterSpacing: '-0.027em', fontWeight: '700' }],
        h1: ['clamp(2rem, 4.7vw, 3rem)', { lineHeight: '1.15', letterSpacing: '-0.021em', fontWeight: '700' }],
        h2: ['clamp(1.625rem, 3.52vw, 2.25rem)', { lineHeight: '1.2', letterSpacing: '-0.019em', fontWeight: '700' }],
        h3: ['clamp(1.3125rem, 2.35vw, 1.5rem)', { lineHeight: '1.3', letterSpacing: '-0.01em', fontWeight: '600' }],
        'card-title': ['clamp(1.125rem, 1.95vw, 1.25rem)', { lineHeight: '1.4', fontWeight: '600' }],
        price: ['clamp(1.5rem, 3.125vw, 2rem)', { lineHeight: '1.2', letterSpacing: '-0.02em', fontWeight: '700' }],
        body: ['clamp(0.9375rem, 1.2vw, 1rem)', { lineHeight: '1.6', letterSpacing: '0.005em', fontWeight: '400' }],
        secondary: ['0.875rem', { lineHeight: '1.5', fontWeight: '400' }],
        nav: ['0.875rem', { lineHeight: '1.4', fontWeight: '500' }],
        btn: ['0.9375rem', { lineHeight: '1.25', letterSpacing: '0.01em', fontWeight: '600' }],
        label: ['0.75rem', { lineHeight: '1.3', letterSpacing: '0.04em', fontWeight: '500' }],
      },
      colors: {
        bg: {
          DEFAULT: 'rgb(var(--bg) / <alpha-value>)',
          elevated: 'rgb(var(--bg-elevated) / <alpha-value>)',
          card: 'rgb(var(--bg-card) / <alpha-value>)',
        },
        surface: {
          DEFAULT: 'rgb(var(--bg-card) / <alpha-value>)',
          hover: 'rgb(var(--bg-elevated) / <alpha-value>)',
        },
        line: {
          DEFAULT: 'rgb(var(--border) / <alpha-value>)',
          light: 'rgb(var(--border-light) / <alpha-value>)',
        },
        ink: {
          primary: 'rgb(var(--text-primary) / <alpha-value>)',
          secondary: 'rgb(var(--text-secondary) / <alpha-value>)',
          muted: 'rgb(var(--text-muted) / <alpha-value>)',
        },
        accent: {
          DEFAULT: 'rgb(var(--accent) / <alpha-value>)',
          dark: 'rgb(var(--accent-dark) / <alpha-value>)',
          glow: 'rgb(var(--accent-glow) / <alpha-value>)',
          foreground: 'rgb(var(--text-inverse) / <alpha-value>)',
        },
        primary: {
          DEFAULT: 'rgb(var(--accent) / <alpha-value>)',
          foreground: 'rgb(var(--text-inverse) / <alpha-value>)',
        },
        secondary: {
          DEFAULT: 'rgb(var(--bg-elevated) / <alpha-value>)',
          foreground: 'rgb(var(--text-primary) / <alpha-value>)',
        },
        destructive: {
          DEFAULT: 'rgb(var(--text-primary) / <alpha-value>)',
          foreground: 'rgb(var(--text-inverse) / <alpha-value>)',
        },
        muted: {
          DEFAULT: 'rgb(var(--bg-elevated) / <alpha-value>)',
          foreground: 'rgb(var(--text-secondary) / <alpha-value>)',
        },
        ring: {
          DEFAULT: 'rgb(var(--accent-dark) / <alpha-value>)',
        },
        background: 'rgb(var(--bg))',
        foreground: 'rgb(var(--text-primary))',
        input: 'rgb(var(--border-light) / <alpha-value>)',
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
        card: '14px',
        btn: '10px',
      },
      maxWidth: {
        '7xl': '80rem',
        site: '1200px',
        wide: '1280px',
        readable: '680px',
        hero: '800px',
      },
      spacing: {
        'section-mobile': '40px',
        'section-tablet': '56px',
        'section-desktop': '80px',
        header: '72px',
        'header-mobile': '60px',
      },
      height: {
        btn: '48px',
        input: '48px',
      },
    },
  },
  plugins: [],
};
