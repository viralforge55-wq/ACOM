import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        paper: "#FAF9F6",
        surface: "#FFFFFF",
        pedestal: "#F3F4F2",
        ink: "#1A1D1B",
        muted: "#6B726E",
        line: "#E5E5E0",
        accent: "#2B4535",
        "accent-hover": "#1F3528",
        callout: "#F4F2EE",
      },
    },
  },
  plugins: [],
};

export default config;
