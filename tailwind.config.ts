import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",  // <-- include this if using App Router
  ],
  theme: {
    extend: {},
  },
  plugins: [
    require("@tailwindcss/typography"), // works fine as require here
  ],
};

export default config;
