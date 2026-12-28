import type { Config } from "tailwindcss";

// Single source of truth for colours, fonts and corners.
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    // Every corner is 6px. rounded-full is only for dots, avatars and the chat button.
    borderRadius: {
      none: "0", sm: "4px", DEFAULT: "6px", md: "6px", lg: "6px",
      xl: "6px", "2xl": "6px", "3xl": "6px", full: "9999px",
    },
    extend: {
      colors: {
        background: "#F6F7F9", // Mist: page background
        surface: "#FFFFFF",    // price boxes, chat screens
        section: "#F6F7F9",    // old name, kept so current components work
        primary: "#14171F",    // text
        secondary: "#555C6B",  // supporting text
        accent: { DEFAULT: "#1F45C7", hover: "#18379F" }, // cobalt
        border: "#DDE0E6",     // dividers
        whatsapp: "#0F7A4F",   // WhatsApp actions only
      },
      fontFamily: {
        sans: ["var(--font-body)", "sans-serif"],
        display: ["var(--font-display)", "sans-serif"],
      },
      maxWidth: { content: "1100px", prose: "640px" },
      // Flat design: old shadow classes now do nothing.
      boxShadow: { soft: "none", card: "none", lift: "none" },
    },
  },
  plugins: [],
};
export default config;