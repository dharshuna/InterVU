/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./public/index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'dark-purple': '#4C1D95',
        'light-purple': '#C4B5FD',
        'dark-shade': '#2D1B69',
        'gold': '#B3945B',
      },
    },
  },
  plugins: [],
}


