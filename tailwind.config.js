/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        pine: {
          50: "#f0f7f3",
          100: "#dceee3",
          500: "#34795a",
          700: "#22563e",
          900: "#133827",
          950: "#0c291c",
        },
        saffron: "#e3a64f",
        clay: "#c56e48",
        cream: "#faf8f1",
      },
      fontFamily: {
        sans: ["DM Sans", "sans-serif"],
        display: ["Manrope", "sans-serif"],
      },
      boxShadow: {
        soft: "0 20px 60px rgba(18, 56, 39, 0.10)",
      },
    },
  },
  plugins: [],
};
