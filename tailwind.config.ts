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
        "text-primary": "#333",
        "text-secondary": "#777",
      },
    },
  },
  plugins: [],
};

export default config;
