import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ["Tomorrow", "sans-serif"],
        body: ["Nunito Sans", "sans-serif"],
        sans: ["Nunito Sans", "sans-serif"],
        tomorrow: ["Tomorrow", "sans-serif"],
        "nunito-sans": ["Nunito Sans", "sans-serif"],
      },
      colors: {
        "app-base": "#0a0a0b",
        "app-surface": "#111113",
        "app-elevated": "#18181b",
        "app-overlay": "#1e1e22",
        "app-input": "#141416",
        "app-selected": "#1c1c20",
        "text-primary-dark": "#F0F0F3",
        "text-secondary-dark": "#D4D4D8",
        "text-muted-dark": "#A1A1AA",
        "text-faint-dark": "#71717A",
      },
    },
  },
  plugins: [],
};

export default config;
