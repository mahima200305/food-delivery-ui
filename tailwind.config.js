/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#fff4ee",
          100: "#ffe6d7",
          200: "#ffc7a8",
          300: "#ffa06d",
          400: "#ff7b42",
          500: "#f75b22",
          600: "#dc4315",
          700: "#b73112",
          800: "#932916",
          900: "#782517",
        },
      },
      boxShadow: {
        soft: "0 18px 60px rgba(15, 23, 42, 0.08)",
        lift: "0 24px 70px rgba(247, 91, 34, 0.18)",
      },
      fontFamily: {
        body: ["DM Sans", "sans-serif"],
        heading: ["Plus Jakarta Sans", "sans-serif"],
      },
    },
  },
  plugins: [],
};
