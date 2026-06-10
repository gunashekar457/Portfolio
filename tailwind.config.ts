import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        surface: "rgb(var(--surface) / <alpha-value>)",
        panel: "rgb(var(--panel) / <alpha-value>)",
        muted: "rgb(var(--muted) / <alpha-value>)",
        text: "rgb(var(--text) / <alpha-value>)",
        accent: "rgb(var(--accent) / <alpha-value>)",
        signal: "rgb(var(--signal) / <alpha-value>)",
        voltage: "rgb(var(--voltage) / <alpha-value>)",
        ember: "rgb(var(--ember) / <alpha-value>)"
      },
      boxShadow: {
        glow: "0 0 36px rgb(var(--accent) / 0.22)",
        ember: "0 0 28px rgb(var(--ember) / 0.18)"
      },
      backgroundImage: {
        "scan-lines":
          "linear-gradient(rgb(255 255 255 / 0.035) 1px, transparent 1px)",
        "radial-grid":
          "radial-gradient(circle at 1px 1px, rgb(var(--accent) / 0.22) 1px, transparent 0)"
      },
      gridTemplateColumns: {
        13: "repeat(13, minmax(0, 1fr))"
      }
    }
  },
  plugins: []
};

export default config;
