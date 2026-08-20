import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          deep: "#003366",
          blue: "#0056b3",
          light: "#0077cc",
        },
        care: {
          teal: "#129990",
          green: "#007B5E",
        },
        pulse: {
          red: "#c00000",
          bright: "#ff0000",
          flare: "#ff5722",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 10px 30px -12px rgba(0, 51, 102, 0.18)",
        card: "0 4px 20px rgba(0, 51, 102, 0.08)",
      },
      backgroundImage: {
        "vital-line":
          "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 40'%3E%3Cpath d='M0 20 H150 L165 5 L180 35 L195 20 H400' fill='none' stroke='%23129990' stroke-width='2'/%3E%3C/svg%3E\")",
      },
      keyframes: {
        pulseline: {
          "0%": { strokeDashoffset: "1000" },
          "100%": { strokeDashoffset: "0" },
        },
      },
      animation: {
        pulseline: "pulseline 2.4s ease-out forwards",
      },
    },
  },
  plugins: [],
};
export default config;
