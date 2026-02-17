import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx}", "./components/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#2F4F4F",
        secondary: "#F5F1EA",
        accent: "#D8A47F",
        accentDark: "#A67C52",
        neutralDark: "#2A2A2A",
      },
      fontFamily: {
        heading: "var(--font-heading)",
        body: "var(--font-body)",
      },
      animation: {
        'fade-in': 'fadeIn 0.7s ease-out forwards',
        'fade-in-up': 'fadeInUp 0.7s ease-out forwards',
        'scale-in': 'scaleIn 0.7s ease-out forwards',
        'image-reveal': 'imageReveal 1.2s cubic-bezier(0.83, 0, 0.17, 1) forwards',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        scaleIn: {
          '0%': { opacity: '0', transform: 'scale(0.95)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        imageReveal: {
          '0%': { clipPath: 'inset(100% 0 0 0)', transform: 'scale(1.1)' },
          '100%': { clipPath: 'inset(0 0 0 0)', transform: 'scale(1)' },
        }
      }
    },
  },
  plugins: [],
};

export default config;
