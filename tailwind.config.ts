import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./components/**/*.{ts,tsx}', './app/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-body)', 'system-ui', 'sans-serif'],
        display: ['var(--font-display)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-mono)', 'ui-monospace', 'monospace'],
      },
      colors: {
        paper: '#F7F9F6',
        surface: '#FFFFFF',
        ink: '#10231D',
        muted: '#4F6059',
        line: '#D9E0DB',
        // Bangladesh flag green and red: green carries the brand, red marks status only
        leaf: { DEFAULT: '#006A4E', deep: '#00402F', wash: '#E3F0EA' },
        signal: '#C8202C',
        // nucleotide colours for the hero alignment
        nt: { a: '#2E9E6B', c: '#2F6FDB', g: '#C98A0C', t: '#C8202C' },
      },
    },
  },
  plugins: [],
}

export default config
