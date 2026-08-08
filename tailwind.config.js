/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        navy: {
          50: "#eef2fb",
          100: "#d7e0f4",
          200: "#aec0e9",
          300: "#7f9bda",
          400: "#4d6dc4",
          500: "#2d4aa8",
          600: "#1f3585",
          700: "#182a68",
          800: "#0f1c48",
          900: "#0a1330",
          950: "#060c1f",
        },
        teal: {
          50: "#eafbfa",
          100: "#cdf4f1",
          200: "#9de8e3",
          300: "#65d5cf",
          400: "#33b9b4",
          500: "#1a9c98",
          600: "#147d7c",
          700: "#146464",
          800: "#155050",
          900: "#144343",
        },
        gold: {
          50: "#fff8ec",
          100: "#ffecc7",
          200: "#ffd98a",
          300: "#ffbf4d",
          400: "#ffa621",
          500: "#f98a08",
          600: "#dd6704",
          700: "#b74807",
          800: "#93380c",
          900: "#792f0d",
        },
      },
      fontFamily: {
        display: ["'Fraunces'", "serif"],
        body: ["'Inter'", "sans-serif"],
      },
      boxShadow: {
        soft: "0 10px 40px -12px rgba(10, 19, 48, 0.25)",
        card: "0 8px 30px -10px rgba(10, 19, 48, 0.18)",
      },
    },
  },
  plugins: [],
}
