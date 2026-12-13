/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        forest: { DEFAULT: '#0F3B2E', 2: '#164A3A', 3: '#1F4A3B', line: '#2E5A4B' },
        sand: { DEFAULT: '#F3EDE3', 2: '#E8DECD' },
        paper: '#FBF8F3',
        tang: { DEFAULT: '#FF6B2C', hover: '#FF824B', ink: '#2A0F02' },
        ink: '#13201A',
        muted: '#55625B',
        mint: '#CFE0D6',
        line: '#D8CDBB'
      },
      fontFamily: {
        serif: ['Fraunces', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif']
      },
      maxWidth: { wrap: '1240px' },
      boxShadow: {
        glass: '0 1px 0 rgba(255,255,255,.5) inset, 0 20px 40px -24px rgba(15,59,46,.45)',
        lift: '0 24px 48px -28px rgba(15,59,46,.55)'
      },
      transitionTimingFunction: { out: 'cubic-bezier(.22,1,.36,1)', spring: 'cubic-bezier(.34,1.56,.64,1)' }
    }
  },
  plugins: []
}
