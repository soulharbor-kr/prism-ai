import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#0F172A",
        paper: "#FAFAF7",
        accent: "#0891B2",
        prism: {
          u: "#6366F1",
          p: "#8B5CF6",
          v: "#EC4899",
          e: "#F59E0B",
          x: "#10B981",
          l: "#0891B2",
        },
      },
      fontFamily: {
        sans: ["Pretendard", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
