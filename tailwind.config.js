/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Rubik', 'sans-serif'],
        rubik: ['Rubik', 'sans-serif'],
      },
      colors: {
        bg: {
          DEFAULT: 'rgb(var(--bg))',
          elevated: 'rgb(var(--bg-elevated))',
          card: 'rgb(var(--bg-card))',
        },
        surface: {
          DEFAULT: 'rgb(26 22 36)',
          hover: 'rgb(42 36 54)',
        },
        line: {
          DEFAULT: 'rgb(42 36 54)',
          light: 'rgb(66 56 82)',
        },
        ink: {
          primary: 'rgb(245 243 250)',
          secondary: 'rgb(167 162 185)',
          muted: 'rgb(120 114 138)',
        },
        accent: {
          DEFAULT: 'rgb(167 139 250)',
          dark: 'rgb(139 92 246)',
          glow: 'rgb(167 139 250)',
        },
        primary: {
          DEFAULT: 'rgb(139 92 246)',
          foreground: 'rgb(245 243 250)',
        },
        secondary: {
          DEFAULT: 'rgb(76 63 102)',
          foreground: 'rgb(245 243 250)',
        },
        destructive: {
          DEFAULT: 'rgb(239 68 68)',
          foreground: 'rgb(245 243 250)',
        },
        muted: {
          DEFAULT: 'rgb(42 36 54)',
          foreground: 'rgb(167 162 185)',
        },
        accent: {
          DEFAULT: 'rgb(167 139 250)',
          foreground: 'rgb(245 243 250)',
        },
        ring: {
          DEFAULT: 'rgb(139 92 246)',
        },
        background: 'rgb(var(--bg))',
        foreground: 'rgb(var(--text-primary))',
        input: 'rgb(66 56 82)',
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
