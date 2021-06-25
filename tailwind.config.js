module.exports = {
  purge: [],
  darkMode: false, // or 'media' or 'class'
  theme: {
    extend: {
      fontFamily: {
        sans: ['Roboto', 'Helvetica', 'sans-serif'],
      },
      colors: {
        grey: {
          100: "#f2f2f2"
        },
        darkgrey: {
          100: "#1e1e1e"
        }
      }
    },
  },
  variants: {
    extend: {},
  },
  plugins: [
    require('@tailwindcss/forms'),
  ],
}
