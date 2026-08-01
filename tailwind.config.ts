import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        canvas: "#f7f5f0",
        ink: "#171a1f",
        navy: "#122c4a",
        blue: "#5d7791",
        amber: "#c68b2c",
        line: "#dcd8cf",
      },
      fontFamily: { sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"] },
      boxShadow: { soft: "0 12px 36px rgba(18, 44, 74, 0.08)" },
    },
  },
  plugins: [require("@tailwindcss/typography")],
};

export default config;
