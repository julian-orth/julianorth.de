/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  content: [
    "./src/**/*.{js,ts,jsx,tsx}",
    "./app/**/*.{js,ts,jsx,tsx}",
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: {
          DEFAULT: "#18181b",
          light: "#232336",
        },
        foreground: {
          DEFAULT: "#e5e7eb",
          subtle: "#a1a1aa",
        },
        accent: {
          DEFAULT: "#6366f1",
        },
      },
      fontFamily: {
        mono: ["Fira Mono", "Menlo", "Monaco", "Consolas", "monospace"],
      },
    },
  },
  plugins: [],
};
