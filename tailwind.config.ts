import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        paper: "#fefdfc",
        card: "#ffffff",
        ink: "#1c222b",
        primary: "#1c59e4",
        pine: "#1d8042",
        clay: "#b42318",
        gold: "#ffd22e",
      },
      fontFamily: {
        sans: ['"DM Sans"', "sans-serif"],
        // Heading face. Palatino is retired; existing `font-serif` classes use this stack.
        serif: ['"Bricolage Grotesque"', "sans-serif"],
        display: ['"Bricolage Grotesque"', "sans-serif"],
      },
      borderRadius: {
        beacon: "8px",
      },
    },
  },
  plugins: [],
};

export default config;
