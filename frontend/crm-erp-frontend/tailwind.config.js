/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        vault: {
          bg: '#0a0a0a',       // Deepest Black
          card: '#111111',     // Card Background
          gold: '#c9a96e',     // The Luxury Gold
          goldDark: '#a68c50', // Darker Gold for hover
          muted: '#aaaaaa',    // Muted Text
          border: '#222222',   // Subtle Borders
        }
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'serif'],
        sans: ['Inter', 'sans-serif'],
      }
    },
  },
  plugins: [],
}