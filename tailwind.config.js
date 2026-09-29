/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['OpenAI Sans', 'Helvetica Neue', 'Arial', 'sans-serif'],
        rubik: ['OpenAI Sans', 'Helvetica Neue', 'Arial', 'sans-serif'],
        display: ['OpenAI Sans', 'Helvetica Neue', 'Arial', 'sans-serif'],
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
      },
      maxWidth: {
        '7xl': '80rem',
      },
    },
  },
  plugins: [],
};
