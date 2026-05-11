import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Microsoft Word for Mac — Light mode palette
        word: {
          chrome: "#faf9f8",       // top title bar background
          ribbon: "#faf9f8",       // ribbon background
          ribbonAlt: "#f3f2f1",    // soft alt for hover/active
          divider: "#e1dfdd",      // hairlines between groups & under ribbon
          stroke: "#d2d0ce",       // borders around inputs / dropdowns
          ink: "#242424",          // primary text
          inkSoft: "#605e5c",      // secondary text
          inkMuted: "#8a8886",     // tertiary text
          canvas: "#e6e6e6",       // gray area outside the page
          page: "#ffffff",         // the actual page background
          accent: "#2b579a",       // official Word blue (tab underline, links)
          accentSoft: "#eaf1fb",   // light blue (hover on accent things)
          shareBtn: "#2b579a",     // share button blue
          danger: "#d83b01",
          // Format-button color cues
          colorA: "#c83b14",       // small red bar under "A" (font color)
          highlight: "#ffe600",    // highlighter yellow
        },
      },
      fontFamily: {
        // Body text on the page: Aptos with Calibri / system fallbacks
        word: ['Aptos', '"Aptos Display"', 'Calibri', '"Segoe UI"', 'Helvetica', 'Arial', 'sans-serif'],
        // Chrome / UI font
        ui: ['"Segoe UI"', '-apple-system', 'BlinkMacSystemFont', 'system-ui', 'Roboto', 'Helvetica', 'Arial', 'sans-serif'],
      },
      boxShadow: {
        page: "0 0 0 1px #d2d0ce, 0 2px 8px rgba(0,0,0,0.08)",
        ribbon: "0 1px 0 #e1dfdd",
      },
    },
  },
  plugins: [],
};

export default config;
