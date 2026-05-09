import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        "dark-bg": "#0a0a0a",
        "dark-card": "#141414",
        "dark-border": "#1f1f1f",
        "off-white": "#f5f5f5",
        "gray-text": "#9a9a9a",
        primary: "#39ff7a",
        "primary-hover": "#2fd866",
      },
      fontFamily: {
        display: ["var(--font-syne)", "sans-serif"],
        body: ["var(--font-dm-sans)", "sans-serif"],
      },
      boxShadow: {
        glow: "0 0 40px rgba(57, 255, 122, 0.25)",
      },
    },
  },
  plugins: [],
};
export default config;
