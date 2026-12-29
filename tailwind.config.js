/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        charcoal: "#111111",
        ivory: "#FFFDF8",
        gold: "#F4C400",
        "soft-gold": "#FFF4B8",
        ink: "#555555",
      },
      fontFamily: {
        display: ['"DM Serif Display"', "Georgia", "serif"],
        sans: ["Inter", "Arial", "sans-serif"],
      },
      boxShadow: { soft: "0 20px 60px rgba(17,17,17,.08)" },
    },
  },
  plugins: [],
};
