/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        display: ['"Cabinet Grotesk"', '"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      colors: {
        brand: {
          blue: '#4361ee',
          'blue-hover': '#3a53d0',
          dark: '#08080a',
          darker: '#040405',
          card: '#111116',
          border: 'rgba(255, 255, 255, 0.08)',
          light: '#f8fafc',
          muted: '#8e8ea0',
        }
      },
      boxShadow: {
        'glow-blue': '0 0 50px -10px rgba(67, 97, 238, 0.35)',
        'glow-purple': '0 0 60px -15px rgba(139, 92, 246, 0.3)',
        'glow-warm': '0 0 70px -10px rgba(249, 115, 22, 0.25)',
        'card-dark': '0 20px 40px -15px rgba(0, 0, 0, 0.7)',
        'card-light': '0 20px 40px -15px rgba(0, 0, 0, 0.06)',
      },
      animation: {
        'pulse-slow': 'pulse 6s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 5s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        }
      }
    },
  },
  plugins: [],
}
