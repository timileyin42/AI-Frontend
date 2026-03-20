import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          primary: "#0F172A",
          secondary: "#10B981",
          tertiary: "#6366F1",
          canvas: "#F8FAFC",
          surface: "#FFFFFF",
          low: "#F2F4F6",
          high: "#E6E8EA",
          text: "#191C1E",
          muted: "#45464D"
        }
      },
      fontFamily: {
        headline: ["var(--font-manrope)"],
        body: ["var(--font-inter)"]
      },
      boxShadow: {
        ambient: "0 20px 40px -10px rgba(15, 23, 42, 0.08)",
        glow: "0 0 0 2px rgba(16, 185, 129, 0.2)"
      },
      keyframes: {
        pulseSlow: {
          "0%, 100%": { opacity: "0.85" },
          "50%": { opacity: "1" }
        }
      },
      animation: {
        pulseSlow: "pulseSlow 4s ease-in-out infinite"
      }
    }
  },
  plugins: []
};

export default config;
