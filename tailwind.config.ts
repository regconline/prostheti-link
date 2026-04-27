import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        navy: "#14213D",
        "deep-blue": "#003B5C",
        teal: "#0F4C5C",
        orange: "#F58220",
        "soft-orange": "#FFB15C",
        paper: "#F8F7F3",
        slate: "#475569",
        dark: "#0F172A"
      },
      boxShadow: {
        soft: "0 12px 30px rgba(15, 23, 42, 0.08)"
      }
    }
  },
  plugins: []
};

export default config;
