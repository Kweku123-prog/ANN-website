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
        },
      },
    },
    plugins: [],
  }
