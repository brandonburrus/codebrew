const colors = require('tailwindcss/colors');

module.exports = {
  content: ['./src/**/*.{js,ts,jsx,tsx}'],
  // darkMode: false,
  theme: {
    colors: {
      transparent: 'transparent',
      current: 'currentColor',
      black: colors.black,
      white: colors.white,
      gray: colors.gray,
      emerald: colors.emerald,
      indigo: {
        DEFAULT: '#6466DD',
        50: '#FBFBFE',
        100: '#EAEAFA',
        200: '#C8C9F3',
        300: '#A7A8EC',
        400: '#8587E4',
        500: '#6466DD',
        600: '#3639D3',
        700: '#2628AB',
        800: '#1B1D7D',
        900: '#11124F',
      },
      yellow: colors.yellow,
    },
    extend: {
      fontFamily: { sans: ['var(--font-azeret-mono)'] },
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
    require('@tailwindcss/aspect-ratio'),
    require('@tailwindcss/typography'),
  ],
};
