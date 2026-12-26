/** @format */

import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#00ABB6",
        secondary: "#0B0B0B",
        accent: "#C5A66B",
        ink: "#0B0B0B",
      },
      fontFamily: {
        heading: ["Bricolage Grotesque Variable", "sans-serif"],
        body: ["Geist Variable", "sans-serif"],
        mono: ["Geist Mono Variable", "monospace"],
      },
    },
  },
};
export default config;
