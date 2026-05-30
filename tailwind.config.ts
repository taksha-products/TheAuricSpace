import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./emails/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    // NOTE: We override Tailwind's default `screens` here. `sm` is now 375px
    // (standard phone) instead of 640px so phone-vs-phone variants work, and
    // a new `xs` (320px) and `3xl` (1920px) bracket are added.
    screens: {
      xs: "320px",
      sm: "375px",
      md: "768px",
      lg: "1024px",
      xl: "1280px",
      "2xl": "1536px",
      "3xl": "1920px",
    },
    extend: {
      colors: {
        "auric-gold": "#C89B2B",
        "champagne-gold": "#D8BE73",
        "sand-gold": "#D1B46A",
        "stone-grey": "#A9A3A3",
        "mist-grey": "#C9CCCD",
        ivory: "#F5F5F3",
        "deep-black": "#0A0A0A",
      },
      fontFamily: {
        heading: ["var(--font-syne)", "sans-serif"],
        sans: ["var(--font-inter)", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
