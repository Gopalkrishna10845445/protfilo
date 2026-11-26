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
        apple: {
          black: "#000000",
          void: "#050507",
          "tile-1": "#1D1D1F",
          "tile-2": "#272729",
          "tile-3": "#2A2A2C",
          surface: "#121214",
          parchment: "#F5F5F7",
          white: "#FFFFFF",
          primary: "#FFFFFF",
          secondary: "#CCCCCC",
          muted: "#86868B",
          subtle: "#515154",
          blue: "#0066CC",
          "blue-dark": "#2997FF",
          "blue-focus": "#0071E3",
          hairline: "rgba(255, 255, 255, 0.08)",
          "hairline-light": "rgba(255, 255, 255, 0.14)",
          "hairline-focus": "rgba(41, 151, 255, 0.4)",
        },
      },
      fontFamily: {
        sans: [
          "-apple-system",
          "BlinkMacSystemFont",
          "SF Pro Display",
          "SF Pro Text",
          "var(--font-inter)",
          "Inter",
          "system-ui",
          "sans-serif",
        ],
        mono: [
          "SF Mono",
          "JetBrains Mono",
          "Menlo",
          "Monaco",
          "Consolas",
          "monospace",
        ],
      },
      letterSpacing: {
        "apple-hero": "-0.025em",
        "apple-tight": "-0.015em",
        "apple-body": "-0.011em",
      },
      lineHeight: {
        "apple-hero": "1.08",
        "apple-display": "1.12",
        "apple-body": "1.47",
        "apple-dense": "2.41",
      },
      borderRadius: {
        "apple-xs": "5px",
        "apple-sm": "8px",
        "apple-md": "11px",
        "apple-lg": "18px",
        "apple-pill": "9999px",
      },
      boxShadow: {
        "apple-product": "0 20px 40px -15px rgba(0, 0, 0, 0.6), 0 0 1px rgba(255, 255, 255, 0.1)",
        "apple-card": "0 4px 20px rgba(0, 0, 0, 0.4)",
        "apple-glow": "0 0 30px rgba(41, 151, 255, 0.2)",
      },
    },
  },
  plugins: [],
};

export default config;
