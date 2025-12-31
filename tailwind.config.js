/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}", "./public/index.html"],
  theme: {
    extend: {
      colors: {
        primary: "#8FBC8F", // Calming Sage Green
        secondary: "#87CEEB", // Soft Sky Blue
        accent: "#FF7F7F", // Warm Coral
        lavender: "#E6E6FA", // Gentle Lavender
        sunrise: "#FFB366", // Sunrise Orange
        cream: "#FFF8E7", // Soft Cream
        charcoal: "#4A4A4A", // Charcoal Gray
        mint: "#B2E0D4", // Mint Green
      },
    },
  },
  plugins: [],
};
