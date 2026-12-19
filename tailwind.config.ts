import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        canvas: "#000000",
        card: "#141414",
        crimson: "#DD0E45",
        ink: {
          primary: "rgba(255, 255, 255, 0.96)",
          secondary: "rgba(255, 255, 255, 0.56)",
          muted: "rgba(255, 255, 255, 0.40)",
          hairline: "rgba(255, 255, 255, 0.08)",
          glass: "rgba(255, 255, 255, 0.08)",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "monospace", "sans-serif"],
        sans: [
          "var(--font-inter)",
          "Inter",
          "-apple-system",
          "BlinkMacSystemFont",
          "sans-serif",
        ],
        mono: [
          "var(--font-mono)",
          "ui-monospace",
          "SFMono-Regular",
          "Menlo",
          "monospace",
        ],
      },
      borderRadius: {
        bento: "40px",
        "bento-sm": "24px",
        pill: "100px",
      },
      screens: {
        tablet: "810px",
        desktop: "1200px",
      },
    },
  },
  plugins: [],
};

export default config;
