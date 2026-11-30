import type { Config } from "tailwindcss";

export default {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: { volt: "#d4ff00", ink: "#0a0a0a", smoke: "#f5f5f4" },
      fontFamily: { display: ["var(--font-sans)"], mono: ["ui-monospace", "monospace"] }
    }
  },
  plugins: [require("tailwindcss-animate")]
} satisfies Config;
