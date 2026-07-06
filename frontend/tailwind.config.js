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
          500: "#6366f1",
          600: "#4f46e5",
          700: "#3a2fc4",
          800: "#241f80",
          900: "#1a1660",
          950: "#0d0a3a",
        },
        accent: {
          DEFAULT: "#25D366",
          dark: "#128C7E",
        },
        ink: {
          DEFAULT: "#f8fafc",
          muted: "#94a3b8",
          subtle: "#64748b",
        },
        surface: {
          DEFAULT: "#0a0a0a",
          alt: "#0e0e0e",
          card: "#111111",
          dark: "#060606",
        },
        line: "rgba(255,255,255,0.08)",
      },
      fontFamily: {
        display: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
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
        xl: "0.875rem",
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
        14: "7rem",
        16: "8rem",
        20: "10rem",
        24: "12rem",
        30: "15rem",
      },
      maxWidth: {
        container: "1120px",
      },
      letterSpacing: {
        tightest: "-0.03em",
        tighter: "-0.02em",
      },
      lineHeight: {
        hero: "1.1",
        section: "1.2",
        body: "1.7",
      },
      boxShadow: {
        card: "0 0 0 1px rgba(255,255,255,0.08)",
        glow: "0 0 60px -6px rgba(99,102,241,0.15)",
        soft: "0 0 0 1px rgba(99,102,241,0.12)",
      },
      keyframes: {
        cursorBlink: {
          "0%, 49%": { opacity: 1 },
          "50%, 100%": { opacity: 0 },
        },
        fadeUp: {
          "0%": { opacity: 0, transform: "translateY(12px)" },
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
