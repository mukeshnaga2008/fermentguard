/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        background: '#080c14',
        surface: {
          DEFAULT: '#0f172a',
          hover: '#1e293b',
          card: '#0d1527',
          border: '#1e293b'
        },
        navy: {
          950: '#060a12',
          900: '#080c14',
          850: '#0b1120',
          800: '#0f172a',
          700: '#1e293b',
          600: '#334155'
        },
        cyan: {
          DEFAULT: '#06b6d4',
          glow: '#22d3ee',
          dim: '#0891b2'
        },
        teal: {
          DEFAULT: '#14b8a6',
          dim: '#0d9488'
        },
        electric: '#3b82f6',
        success: '#10b981',
        warning: '#f59e0b',
        danger: '#ef4444',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
      },
      boxShadow: {
        'glow-cyan': '0 0 15px -3px rgba(6, 182, 212, 0.3)',
        'glow-teal': '0 0 15px -3px rgba(20, 184, 166, 0.3)',
        'glow-amber': '0 0 15px -3px rgba(245, 158, 11, 0.3)',
        'glow-electric': '0 0 15px -3px rgba(59, 130, 246, 0.3)',
        'panel': '0 4px 20px -2px rgba(0, 0, 0, 0.5)',
      }
    },
  },
  plugins: [],
}
