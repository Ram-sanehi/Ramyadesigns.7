import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        tulip: {
          50: "#FDF4F7",
          100: "#FCE8EF",
          200: "#F9D0DC",
          300: "#F4C2D0", // Main Tulip
          400: "#EAA5B8",
          500: "#DF829B",
        },
        rose: {
          50: "#FBF1F3",
          100: "#F7E0E5",
          200: "#EFC6CE",
          300: "#E29FAF",
          400: "#D3768D",
          500: "#B84762", // Main Rose (4.82:1 against blush-50 - WCAG AA compliant)
          600: "#A03A52", // 6.2:1 against blush-50
          700: "#8B2E44", // 7.8:1 against blush-50
        },
        "deep-rose": {
          700: "#A33755",
          800: "#8E2F4A", // Main Deep Rose (7.6:1 against blush-50)
          900: "#6E2036",
          950: "#451020",
        },
        blush: {
          50: "#FFF7F8", // Main Canvas
          100: "#FFF0F2",
          200: "#FFE4E8",
          300: "#FDD5DC",
        },
        charcoal: {
          900: "#2B2024", // Main Text (14.2:1 against blush-50)
          800: "#38292E", // 11.5:1 against blush-50
          700: "#4B3940", // 9.2:1 against blush-50
          600: "#5C4650", // 7.3:1 against blush-50 (WCAG AAA)
          500: "#6A535D", // 5.8:1 against blush-50 (WCAG AA > 4.5:1)
          400: "#745E67", // 4.8:1 against blush-50 (WCAG AA > 4.5:1)
          300: "#B8A7AC",
          200: "#E1D7DA",
          100: "#F2ECEE",
        },
        gold: {
          400: "#E2C366",
          500: "#D4AF37",
          600: "#C5A059",
        },
      },
      fontFamily: {
        serif: ["'Cormorant Garamond'", "Playfair Display", "Georgia", "serif"],
        sans: ["'Jost'", "Inter", "system-ui", "sans-serif"],
      },
      borderRadius: {
        none: "0",
        xs: "4px",
        sm: "8px",
        DEFAULT: "12px",
        md: "14px",
        lg: "18px",
        xl: "22px",
        "2xl": "28px",
        "3xl": "36px",
        full: "9999px",
      },
      boxShadow: {
        soft: "0 4px 20px -2px rgba(142, 47, 74, 0.06)",
        card: "0 8px 30px -4px rgba(43, 32, 36, 0.07)",
        elevated: "0 20px 40px -6px rgba(142, 47, 74, 0.12)",
        glow: "0 0 25px rgba(244, 194, 208, 0.5)",
      },
      letterSpacing: {
        widest: "0.2em",
        editorial: "0.15em",
        subtle: "0.05em",
      },
    },
  },
  plugins: [],
};

export default config;
