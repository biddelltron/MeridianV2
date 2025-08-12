import type { Config } from "tailwindcss";

export default {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50:  "#eef8ff",
          100: "#d6edff",
          200: "#aedeff",
          300: "#7bcbff",
          400: "#42b1ff",
          500: "#1e94ff",
          600: "#0f76e6",
          700: "#0c5cbc",
          800: "#0f4c95",
          900: "#123f79"
        },
        accent: {
          500: "#ff6a3d"
        }
      }
    }
  },
  plugins: []
} satisfies Config;