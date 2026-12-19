import type { Config } from "tailwindcss";

// Apario-demo skin: cream / chocolate brown / tan, rounded, uppercase headings.
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        cream: "#FAF5EE",
        peach: "#F5E6D8",
        cocoa: "#3B2416",
        tan: "#B07D4F",
        caramel: "#C99A63",
      },
      borderRadius: { card: "20px" },
      fontFamily: { sans: ["Inter", "system-ui", "sans-serif"] },
      keyframes: { marquee: { from: { transform: "translateX(0)" }, to: { transform: "translateX(-50%)" } } },
      animation: { marquee: "marquee 28s linear infinite" },
    },
  },
  plugins: [],
};
export default config;
