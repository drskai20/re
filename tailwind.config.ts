/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // The "Fluid" Palette
        brand: {
          deep: '#0F172A',      // Deep Navy
          royal: '#4F46E5',      // Royal Indigo
          glass: 'rgba(255, 255, 255, 0.08)', // Standard Glass
        },
        accent: {
          neon: '#00F2FF',        // Fluid Neon Blue
          purple: '#A855F7',      // Fluid Purple
        }
      },
      backdropBlur: {
        'xl': '20px',
        '2xl': '30px',
      },
      borderRadius: {
        'fluid': '2rem',
      },
      animation: {
        'fluid-bg': 'gradient-shift 15s ease infinite',
      },
      keyframes: {
        'gradient-shift': {
          '0%, 100%': { 'background-position': '0% 50%' },
          '50%': { 'background-position': '100% 50%' },
        },
      },
    },
  },
  plugins: [],
}
