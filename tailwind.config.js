module.exports = {
  purge: ['./**/*.{js,ts,jsx,tsx}'],
  // darkMode: false,
  plugins: [
    require('@tailwindcss/forms'),
    require('@tailwindcss/aspect-ratio'),
    require('@tailwindcss/typography'),
  ],
};
