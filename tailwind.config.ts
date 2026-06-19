import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}", "./lib/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: "#1f2a29",
        moss: "#496a5a",
        coral: "#db6b57",
        marigold: "#e9a93b",
        mist: "#f4f2ed"
      },
      boxShadow: {
        soft: "0 20px 60px rgba(31, 42, 41, 0.10)"
      }
    }
  },
  plugins: []
};

export default config;
