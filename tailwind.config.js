/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx,js,jsx}"],
  theme: {
    extend: {
      colors: {
        spiderRed: "#FF2B2B",
        neonBlue: "#0B6CFF",
        deepNavy: "#0D1220",
        softWhite: "#E6F0FF"
      },
      boxShadow: {
        glow: "0 0 20px rgba(11,108,255,0.6)"
      }
    },
  },
  plugins: [],
}
