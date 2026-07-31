/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'brand-gold': '#D4AF37', // Elegant gold
        'brand-dark': '#0f0f11', // Deep dark
        'brand-light': '#fdfdfc', // Off-white/ivory
        'brand-accent': '#2563eb', // Blue accent
      },
      fontFamily: {
        'serif': ['Newsreader', 'serif'],
        'sans': ['Geist', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
