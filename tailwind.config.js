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
        obsidian: {
          core: '#0b0f19',
          surface: '#111827',
          card: '#1f2937',
          glow: '#1e293b'
        },
        cyber: {
          teal: '#0ea5e9',
          emerald: '#10b981',
          indigo: '#6366f1',
          yellow: '#f59e0b',
          rose: '#f43f5e'
        }
      },
      fontFamily: {
        sans: ['Outfit', 'Inter', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'Fira Code', 'monospace']
      },
      boxShadow: {
        'glow-teal': '0 0 15px rgba(14, 165, 233, 0.15)',
        'glow-emerald': '0 0 15px rgba(16, 185, 129, 0.15)',
        'glow-indigo': '0 0 15px rgba(99, 102, 241, 0.15)',
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        }
      }
    },
  },
  plugins: [],
}
