import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#5B21B6",
          foreground: "#F5F3FF"
        },
        secondary: {
          DEFAULT: "#0EA5E9",
          foreground: "#F0F9FF"
        }
      }
    }
  },
  plugins: []
};

export default config;
