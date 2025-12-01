module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        primary: '#0b5fff',
        lightGray: '#f5f7fb',
        darkBlue: '#123456'
      },
      fontFamily: {
        sans: ['"Open Sans"', 'ui-sans-serif', 'system-ui']
      },
      borderRadius: {
        'xl': '1rem'
      }
    },
  },
  plugins: [],
}
