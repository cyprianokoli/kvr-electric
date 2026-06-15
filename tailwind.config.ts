import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#fef9f1",
        surface: "#fef9f1",
        "surface-container-low": "#f8f3eb",
        "surface-container": "#f2ede5",
        "surface-container-high": "#ece8e0",
        "on-surface": "#1d1c17",
        "on-surface-variant": "#4b463f",
        tertiary: "#000000",
        "on-tertiary": "#ffffff",
        "secondary-container": "#fe9a6c",
        carbon: "#16130F",
        copper: "#B45F36",
        "copper-light": "#D08A5A",
        "teal-industrial": "#1F4E4A",
      },
      borderRadius: {
        DEFAULT: "0.125rem",
        lg: "0.25rem",
        xl: "0.5rem",
      },
      spacing: {
        margin: "16px",
        "margin-md": "32px",
        gutter: "24px",
        "container-max": "1280px",
      },
      fontFamily: {
        display: ["var(--font-archivo-narrow)", "sans-serif"],
        body: ["var(--font-ibm-plex-sans)", "sans-serif"],
        mono: ["var(--font-ibm-plex-mono)", "monospace"],
      },
      fontSize: {
        "body-lg": ["18px", { lineHeight: "1.6", fontWeight: "400" }],
        "body-md": ["17px", { lineHeight: "1.6", fontWeight: "400" }],
        "headline-sm": ["24px", { lineHeight: "1.3", fontWeight: "600" }],
        "headline-md": ["32px", { lineHeight: "1.2", fontWeight: "600" }],
        "headline-lg": ["40px", { lineHeight: "1.1", fontWeight: "700" }],
        "display-lg": ["56px", { lineHeight: "1.1", letterSpacing: "-0.02em", fontWeight: "700" }],
      },
      maxWidth: {
        container: "1280px",
      },
    },
  },
  plugins: [],
};

export default config;
