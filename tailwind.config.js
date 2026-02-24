/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./App.{js,jsx,ts,tsx}', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#C67C4E',
        secondary: '#EDD6C8',
        dark: '#313131',
        lightGrey: '#E3E3E3',
        softPeach: '#F9F2ED',
        rating: '#FBBE21',
        error: '#ED5151',
      },
      fontFamily: {
        sora: ['Sora'],
      },
    },
  },
  plugins: [],
};
