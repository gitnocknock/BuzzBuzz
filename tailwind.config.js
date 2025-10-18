module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"], // Changed from 'purge' to 'content'
  darkMode: false, 
  theme: {
    extend: {
      fontFamily: {
        crimson: ["Crimson Text", "serif"],
        poller: ["Poller One", "cursive"],
      },
    },
  },
  variants: {
    extend: {},
  },
  plugins: [],
};