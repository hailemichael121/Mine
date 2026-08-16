import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/views/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#FFFFFF",
        secondary: "#222222",
        darkBg: "#222222",
        darkCard: "#1A1A1A",
        gold: {
          400: "#F5C542",
          500: "#E0B93F",
          600: "#D4A32A",
        },
      },
      fontFamily: {
        heading: ['"Mova"', '"Arenq"', '"Ruslan Display"', "system-ui", "sans-serif"],
        body: ['"Mova"', "system-ui", "sans-serif"],
      },
      animation: {
        "spin-slow": "spin 8s linear infinite",
        "pulse-glow": "pulseGlow 2s ease-in-out infinite",
        "float": "float 3s ease-in-out infinite",
      },
      keyframes: {
        pulseGlow: {
          "0%, 100%": { boxShadow: "0 0 10px rgba(245, 197, 66, 0.3)" },
          "50%": { boxShadow: "0 0 22px rgba(245, 197, 66, 0.7)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-6px)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
