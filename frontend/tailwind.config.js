/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        vault: {
          bg: "#0a0a0f",
          surface: "#13131a",
          card: "#17171f",
          border: "#26262f",
          primary: "#6366f1",
          secondary: "#8b5cf6",
          accent: "#22d3ee",
          success: "#22c55e",
          warning: "#f59e0b",
          danger: "#ef4444",
          text: "#e4e4e7",
          muted: "#9ca3af",
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "Fira Code", "monospace"],
      },
      backgroundImage: {
        "grid-pattern":
          "linear-gradient(to right, #1f1f2b 1px, transparent 1px), linear-gradient(to bottom, #1f1f2b 1px, transparent 1px)",
        "gradient-radial": "radial-gradient(circle, var(--tw-gradient-stops))",
      },
      backgroundSize: {
        grid: "32px 32px",
      },
      animation: {
        "fade-in": "fadeIn 0.5s ease-in-out",
        "slide-up": "slideUp 0.4s ease-out",
        float: "float 6s ease-in-out infinite",
        glow: "glow 2.5s ease-in-out infinite",
        "spin-slow": "spin 8s linear infinite",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: 0 },
          "100%": { opacity: 1 },
        },
        slideUp: {
          "0%": { opacity: 0, transform: "translateY(20px)" },
          "100%": { opacity: 1, transform: "translateY(0)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-14px)" },
        },
        glow: {
          "0%, 100%": { boxShadow: "0 0 20px rgba(99,102,241,0.4)" },
          "50%": { boxShadow: "0 0 35px rgba(139,92,246,0.6)" },
        },
      },
      boxShadow: {
        glow: "0 0 25px rgba(99, 102, 241, 0.35)",
        "glow-cyan": "0 0 25px rgba(34, 211, 238, 0.35)",
      },
    },
  },
  plugins: [],
};
