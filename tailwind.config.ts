import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        ink: "#02040a",
        midnight: "#07111f",
        electric: "#00aaff",
        ice: "#dff6ff"
      },
      boxShadow: {
        glow: "0 0 42px rgba(0, 170, 255, 0.28)",
        line: "0 0 0 1px rgba(125, 211, 252, 0.18)"
      }
    }
  },
  plugins: []
};

export default config;
