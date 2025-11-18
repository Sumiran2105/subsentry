/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brandNavy: "#0A1F44",
        brandBlue: "#1A4FFF",
        brandLight: "#DCEBFF",
        brandBg: "#F4F6FA",
      },
    },
  },
  plugins: [],
};
