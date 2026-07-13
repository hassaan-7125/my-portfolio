import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: {
          DEFAULT: "#0B0E1A",
          elevated: "#12162A",
        },
        border: "#232A45",
        "text-primary": "#F1F3FA",
        "text-muted": "#8B92AD",
        "accent-cyan": "#5EEAD4",
        "accent-violet": "#A78BFA",
      },
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        body: ["var(--font-body)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      borderRadius: {
        card: "12px",
        pill: "100px",
      },
      maxWidth: {
        content: "1140px",
      },
      backgroundImage: {
        "gradient-signal":
          "linear-gradient(90deg, #5EEAD4 0%, #A78BFA 100%)",
      },
      boxShadow: {
        "glow-cyan": "0 0 20px rgba(94, 234, 212, 0.35)",
        "glow-violet": "0 0 20px rgba(167, 139, 250, 0.35)",
        "glow-signal":
          "0 0 20px rgba(94, 234, 212, 0.35), 0 0 40px rgba(167, 139, 250, 0.2)",
      },
      animation: {
        "drift": "drift 20s ease-in-out infinite",
        "pulse-slow": "pulse 3s ease-in-out infinite",
        "marquee": "marquee 30s linear infinite",
      },
      keyframes: {
        drift: {
          "0%, 100%": { transform: "translate(0, 0) scale(1)" },
          "33%": { transform: "translate(30px, -20px) scale(1.05)" },
          "66%": { transform: "translate(-20px, 15px) scale(0.95)" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      transitionTimingFunction: {
        "power3-out": "cubic-bezier(0.16, 1, 0.3, 1)",
      },
      spacing: {
        "18": "4.5rem",
        "22": "5.5rem",
        "30": "7.5rem",
        "34": "8.5rem",
        "38": "9.5rem",
        "section-desktop": "32px",
        "section-mobile": "16px",
      },
    },
  },
  plugins: [],
};

export default config;
