import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        background: "#0f172a",
        surface: "#111936",
        accent: "#38bdf8",
        accentMuted: "#0ea5e9",
        text: "#f8fafc",
        muted: "#94a3b8"
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"]
      },
      boxShadow: {
        soft: "0 15px 35px -15px rgba(15, 23, 42, 0.8)"
      }
    }
  },
  plugins: []
};

export default config;
