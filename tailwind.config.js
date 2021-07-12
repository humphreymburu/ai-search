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
          100: "#f2f2f2",
          200: "#656565"
        },
        darkgrey: {
          100: "#1e1e1e"
        },
        blue: {
          100: "#0084b4"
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
