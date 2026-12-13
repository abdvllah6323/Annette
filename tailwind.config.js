/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // every colour is a CSS variable, so the two palettes (and dark mode) share one codebase
        brand: { DEFAULT: 'rgb(var(--brand) / <alpha-value>)', 2: 'rgb(var(--brand-2) / <alpha-value>)', 3: 'rgb(var(--brand-3) / <alpha-value>)', line: 'rgb(var(--brand-line) / <alpha-value>)' },
        accent: { DEFAULT: 'rgb(var(--accent) / <alpha-value>)', hover: 'rgb(var(--accent-hover) / <alpha-value>)', ink: 'rgb(var(--accent-ink) / <alpha-value>)' },
        onbrand: 'rgb(var(--onbrand) / <alpha-value>)',
        soft: 'rgb(var(--soft) / <alpha-value>)',
        cream: 'rgb(var(--cream) / <alpha-value>)',
        paper: 'rgb(var(--paper) / <alpha-value>)',
        card: 'rgb(var(--card) / <alpha-value>)',
        sunk: 'rgb(var(--sunk) / <alpha-value>)',
        sunk2: 'rgb(var(--sunk2) / <alpha-value>)',
        ink: 'rgb(var(--ink) / <alpha-value>)',
        muted: 'rgb(var(--muted) / <alpha-value>)',
        line: 'rgb(var(--line) / <alpha-value>)'
      },
      fontFamily: {
        display: ['Syne', 'Montserrat', 'Jost', 'system-ui', 'sans-serif'],
        wordmark: ['Jost', 'Montserrat', 'Futura', 'sans-serif'],
        sans: ['Jost', 'Montserrat', 'Futura', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif']
      },
      maxWidth: { wrap: '1240px' },
      boxShadow: {
        glass: '0 1px 0 rgba(255,255,255,.5) inset, 0 20px 40px -24px rgb(var(--brand) / .45)',
        lift: '0 24px 48px -28px rgb(var(--brand) / .55)'
      },
      transitionTimingFunction: { out: 'cubic-bezier(.22,1,.36,1)', spring: 'cubic-bezier(.34,1.56,.64,1)' }
    }
  },
  plugins: []
}
