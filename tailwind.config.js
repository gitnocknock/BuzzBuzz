module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  darkMode: false,
  theme: {
    extend: {
      fontFamily: {
        crimson: ["Crimson Text", "serif"],
        poller: ["Poller One", "cursive"],
      },
    },
  },
  plugins: [
    function ({ addUtilities }) {
      addUtilities({
        ".no-scrollbar": {
          "-ms-overflow-style": "none", 
          "scrollbar-width": "none", 
          "&::-webkit-scrollbar": {
            display: "none", 
          },
        },
      });
    },
  ],
};