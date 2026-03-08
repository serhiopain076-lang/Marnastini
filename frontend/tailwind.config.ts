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
        canvas: "#f6f3ee",
        ink: "#181714",
        sand: "#d6c9b6",
        mist: "#ede7de",
        accent: "#6a4f36",
        accentDark: "#4c3827"
      },
      fontFamily: {
        display: ["var(--font-display)"],
        body: ["var(--font-body)"]
      },
      boxShadow: {
        soft: "0 24px 60px rgba(24, 23, 20, 0.08)"
      }
    }
  },
  plugins: []
};

export default config;
