import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-inter)", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      colors: {
        paper: "#0B0D10",
        surface: "#12151B",
        pedestal: "#161A22",
        ink: "#F5F5F7",
        muted: "#A1A8B3",
        line: "rgba(255,255,255,0.06)",
        accent: "#F59E0B",
        "accent-hover": "#FBBF24",
        callout: "#151921",
      },
    },
  },
  plugins: [],
};

export default config;
