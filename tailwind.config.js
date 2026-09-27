/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Josefin Sans', 'sans-serif'],
        rubik: ['Rubik', 'sans-serif'],
        display: ['Anton', 'sans-serif'],
      },
      colors: {
        bg: {
          DEFAULT: 'rgb(var(--bg))',
          elevated: 'rgb(var(--bg-elevated))',
          card: 'rgb(var(--bg-card))',
        },
        surface: {
          DEFAULT: 'rgb(var(--bg-card) / <alpha-value>)',
          hover: 'rgb(var(--blush) / <alpha-value>)',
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
          foreground: 'rgb(var(--text-primary) / <alpha-value>)',
        },
        primary: {
          DEFAULT: 'rgb(var(--accent-dark) / <alpha-value>)',
          foreground: 'rgb(var(--text-primary) / <alpha-value>)',
        },
        secondary: {
          DEFAULT: 'rgb(var(--blush) / <alpha-value>)',
          foreground: 'rgb(var(--text-primary) / <alpha-value>)',
        },
        destructive: {
          DEFAULT: 'rgb(239 68 68)',
          foreground: 'rgb(245 243 250)',
        },
        muted: {
          DEFAULT: 'rgb(var(--blush) / <alpha-value>)',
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
