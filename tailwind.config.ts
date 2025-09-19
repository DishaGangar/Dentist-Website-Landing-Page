import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primaryBlue: "#0071BD",
        textTitle: "#0D0D0D",
        textDescription: "#808080",
        cyan: "#06b6d4",
        teal: "#4fd1c5",
      },
      fontFamily: {
        primary: ["Inter", "sans-serif"],
        secondary: ["Roboto", "sans-serif"],
      },
      fontSize: {
        "h1": "48px",
        "h2": "36px",
        "title": "24px",
        "body-lg": "20px",
        "body": "16px",
        "label": "14px",
      },
      fontWeight: {
        light: 300,
        normal: 400,
        medium: 500,
        semibold: 600,
        bold: 700,
        extrabold: 800,
      },
      spacing: {
        "section-padding": "80px", // for py-20
      },
      width: {
        "hero-img": "36rem",
        "illustration": "16rem",
        "about-img": "491px",
        "benefit-icon": "3rem", // 12 for icon circle
      },
      height: {
        "hero-img": "36rem",
        "illustration": "16rem",
        "about-img": "16rem", // 256px
        "benefit-icon": "3rem", // 12 for icon circle
      },
    },
  },
  plugins: [],
};

export default config;
