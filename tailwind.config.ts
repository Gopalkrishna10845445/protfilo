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
        surface: {
          void: "var(--surface-void, #08090C)",
          workbench: "var(--surface-workbench, #0E1015)",
          panel: "var(--surface-panel, #16181F)",
          input: "var(--surface-input, #1F222B)",
          modal: "var(--surface-modal, #262A36)",
        },
        atelier: {
          primary: "var(--text-primary, #F3F4F6)",
          secondary: "var(--text-secondary, #9FA4B2)",
          muted: "var(--text-muted, #5E6373)",
          inverse: "var(--text-inverse, #08090C)",
        },
        accent: {
          image: "var(--accent-image, #00F0FF)",
          product: "var(--accent-product, #FF6622)",
          catalyst: "var(--accent-catalyst, #A855F7)",
          active: "var(--active-accent, #00F0FF)",
        },
        status: {
          success: "var(--status-success, #10B981)",
          warning: "var(--status-warning, #F59E0B)",
          error: "var(--status-error, #EF4444)",
          demo: "var(--status-demo, #6366F1)",
        },
        border: {
          subtle: "var(--border-subtle, rgba(255, 255, 255, 0.08))",
          medium: "var(--border-medium, rgba(255, 255, 255, 0.16))",
          strong: "var(--border-strong, rgba(255, 255, 255, 0.28))",
        },
      },
      fontFamily: {
        serif: ["var(--font-instrument-serif)", "Instrument Serif", "Georgia", "serif"],
        sans: ["var(--font-plus-jakarta)", "Plus Jakarta Sans", "system-ui", "sans-serif"],
        mono: ["var(--font-jetbrains-mono)", "JetBrains Mono", "monospace"],
      },
      boxShadow: {
        subtle: "0 4px 16px rgba(0, 0, 0, 0.4)",
        elevated: "0 12px 36px rgba(0, 0, 0, 0.6), 0 0 1px rgba(255, 255, 255, 0.1)",
        modal: "0 24px 64px rgba(0, 0, 0, 0.8), 0 0 1px rgba(255, 255, 255, 0.15)",
        "glow-image": "0 0 24px rgba(0, 240, 255, 0.25)",
        "glow-product": "0 0 24px rgba(255, 102, 34, 0.25)",
      },
    },
  },
  plugins: [],
};

export default config;
