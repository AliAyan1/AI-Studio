import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      borderRadius: {
        xl: '16px'
      },
      colors: {
        bg: 'var(--bg)',
        surface: 'var(--surface)',
        'surface-2': 'var(--surface-2)',
        border: 'var(--border)',
        'border-light': 'var(--border-light)',
        accent: 'var(--accent)',
        'accent-dim': 'var(--accent-dim)',
        text: 'var(--text)',
        muted: 'var(--muted)',
        danger: 'var(--danger)'
      },
      boxShadow: {
        soft: '0 10px 40px rgba(0,0,0,0.55)'
      }
    }
  },
  plugins: []
}

export default config

