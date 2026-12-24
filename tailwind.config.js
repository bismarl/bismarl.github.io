/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
    "./node_modules/tw-elements/dist/js/**/*.js",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Source Sans 3"', 'sans-serif'],
        display: ['"Space Grotesk"', 'sans-serif'],
      },
      backgroundImage: {
        'header': "url('/src/assets/images/header.jpeg')",
        'publications': "url('/src/assets/images/publications.jpg')",
        'teaching': "url('/src/assets/images/teaching.jpg')"
      }
    },
  },
  plugins: [require("tw-elements/dist/plugin.cjs")],
}

