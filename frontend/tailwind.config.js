/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        primary: {
          50: "#eef0ff",
          100: "#d9deff",
          200: "#b3bdff",
          300: "#8a96ff",
          400: "#6b6dfa",
          500: "#4f46e5",
          600: "#3a2fc4",
          700: "#2e26a3",
          800: "#241f80",
          900: "#1a1660",
          950: "#0d0a3a",
        },
        accent: {
          DEFAULT: "#25D366",
          dark: "#128C7E",
        },
        ink: {
          DEFAULT: "#0b0a1a",
          muted: "#4b4a63",
          subtle: "#7a7895",
        },
        surface: {
          DEFAULT: "#ffffff",
          alt: "#f6f7fb",
          dark: "#0d0a3a",
        },
      },
      fontFamily: {
        display: ["Space Grotesk", "ui-sans-serif", "system-ui", "sans-serif"],
        sans: [
          "Inter",
          "ui-sans-serif",
          "system-ui",
          "-apple-system",
          "Segoe UI",
          "Roboto",
          "sans-serif",
        ],
        mono: [
          "JetBrains Mono",
          "ui-monospace",
          "SFMono-Regular",
          "Menlo",
          "monospace",
        ],
      },
      borderRadius: {
        xl: "1rem",
        "2xl": "1.25rem",
      },
      spacing: {
        1: "0.5rem",
        2: "1rem",
        3: "1.5rem",
        4: "2rem",
        5: "2.5rem",
        6: "3rem",
        8: "4rem",
        10: "5rem",
        12: "6rem",
        16: "8rem",
        20: "10rem",
        24: "12rem",
      },
      maxWidth: {
        container: "1200px",
      },
      boxShadow: {
        card: "0 10px 30px -12px rgba(15, 12, 60, 0.18)",
        soft: "0 4px 16px -8px rgba(15, 12, 60, 0.10)",
      },
      keyframes: {
        cursorBlink: {
          "0%, 49%": { opacity: 1 },
          "50%, 100%": { opacity: 0 },
        },
        fadeUp: {
          "0%": { opacity: 0, transform: "translateY(8px)" },
          "100%": { opacity: 1, transform: "translateY(0)" },
        },
      },
      animation: {
        cursorBlink: "cursorBlink 1s steps(1) infinite",
        fadeUp: "fadeUp 600ms ease-out both",
      },
    },
  },
  plugins: [],
};
