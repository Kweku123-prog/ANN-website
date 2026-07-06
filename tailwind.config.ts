/** @type {import('tailwindcss').Config} */
export default {
    darkMode: "class",
    content: [
      "./index.html",
      "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
      extend: {
        colors: {
          // Semantic tokens backed by CSS variables (see src/index.css).
          // These flip automatically between light/dark via the `.dark` class.
          page: "var(--bg)",
          surface: "var(--surface)",
          "surface-muted": "var(--surface-muted)",
          foreground: "var(--foreground)",
          "muted-foreground": "var(--muted-foreground)",
          line: "var(--line)",
          brand: "var(--pp-gold)",
          aan: {
            black: "#000000",
            green: "#55b94d",
            bright: "#61ce70",
            footer: "#262f38",
            red: "#eb3443",
            gold: "#f0b84a",
            lime: "#d9ef00",
          },
        },
        fontFamily: {
          aan: ["Poppins", "ui-sans-serif", "system-ui", "sans-serif"],
          display: ["Barlow Semi Condensed", "Poppins", "ui-sans-serif", "sans-serif"],
        },
        boxShadow: {
          glow: "0 0 28px rgba(97, 206, 112, 0.28)",
        },
      },
    },
    plugins: [],
  }
