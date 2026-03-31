/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: '#FAF7F2',
        nude: '#E8D5C4',
        blush: '#D4A5A5',
        gold: '#C9A96E',
        'gold-light': '#E8D4A8',
        'dark-brown': '#2C1810',
        'warm-gray': '#8B7355',
        'soft-pink': '#F0E0D6',
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Jost"', 'sans-serif'],
        display: ['"Cormorant"', 'serif'],
      },
      letterSpacing: {
        widest: '0.3em',
        'ultra-wide': '0.5em',
      },
    },
  },
  plugins: [],
}
