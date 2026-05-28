import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        terra: {
          50:  "#FDF4F0",
          100: "#FAE5DC",
          200: "#F4C4B0",
          300: "#EC9B80",
          400: "#E26847",
          500: "#C84B31",
          600: "#A83A24",
          700: "#8C2D1A",
          800: "#732510",
          900: "#5E1E0B",
          950: "#3D1105",
        },
        surface: {
          DEFAULT: "#1A1A1A",
          muted: "#141414",
          raised: "#222222",
          border: "#2E2E2E",
        },
      },
    },
  },
  plugins: [],
};
export default config;
