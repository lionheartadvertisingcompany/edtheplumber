import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/data/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          red: "#ba0000",
          "red-dark": "#930000",
          "red-soft": "#fdf2f2",
          navy: "#102340",
          "navy-deep": "#0b182d",
          gold: "#e6b33d",
          "gold-light": "#f7d478",
          slate: "#1d2430",
        },
      },
      fontFamily: {
        sans: ["var(--font-source-sans)", "system-ui", "-apple-system", "Segoe UI", "Roboto", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
