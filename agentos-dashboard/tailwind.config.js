/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'agentos': {
          'cyan': '#4fc3f7',
          'purple': '#bb86fc',
          'dark-blue': '#0f2027',
          'navy': '#0F2346',
          'card-bg': '#132A4E',
          'sidebar-bg': '#0B1E3F',
        }
      },
      backgroundImage: {
        'gradient-agent': 'linear-gradient(135deg, #0f2027 0%, #203a43 50%, #2c5364 100%)',
      },
      animation: {
        'pulse-slow': 'pulse 2s infinite',
        'fade-in': 'fadeIn 0.5s ease',
      },
      keyframes: {
        fadeIn: {
          from: { opacity: 0, transform: 'translateY(10px)' },
          to: { opacity: 1, transform: 'translateY(0)' },
        }
      }
    },
  },
  plugins: [],
}