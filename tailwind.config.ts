import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: {
          DEFAULT: "#fdfbf7",
          2: "#faf5f0",
          3: "#f2eae1",
        },
        border: "#f0e5db",
        rose: {
          DEFAULT: "#e2b4b1",
          light: "#f7dcda",
          pale: "#fff9f8",
          dark: "#ba7a76",
          deep: "#8a4f4c",
          border: "#eac9c7",
        },
        gold: {
          DEFAULT: "#d4af37",
          light: "#e8ce73",
          pale: "#f7efc8",
        },
        ink: {
          DEFAULT: "#2c2a29",
          mid: "#5a5552",
          light: "#8c8480",
        },
        whatsapp: {
          DEFAULT: "#25d366",
          dark: "#128c7e",
        },
      },
      fontFamily: {
        body: ["var(--font-body)", "Georgia", "serif"],
        display: ["var(--font-display)", "cursive"],
        sans: ["var(--font-sans)", "sans-serif"],
        script: ["var(--font-script)", "cursive"],
      },
      borderRadius: {
        card: "2.2rem",
        venue: "1.5rem",
        pill: "3rem",
      },
      boxShadow: {
        sm: "0 8px 24px #8a4f4c0f",
        md: "0 16px 48px -8px #8a4f4c24",
        soft: "0 24px 64px -12px #8a4f4c1f",
        polaroid: "0 20px 40px #00000026, 0 1px 3px #0000001a",
        "polaroid-sm": "0 15px 35px #0000001a, 0 5px 15px #0000000d",
      },
      keyframes: {
        float: {
          "0%,100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-8px)" },
        },
        twinkle: {
          "0%,100%": { opacity: "0", transform: "scale(0.5)" },
          "50%": { opacity: "0.8", transform: "scale(1.2)" },
        },
        shimmer: { to: { backgroundPosition: "200%" } },
        bounce2: {
          "0%,20%,50%,80%,100%": { transform: "translateY(0)" },
          "40%": { transform: "translateY(-8px)" },
          "60%": { transform: "translateY(-4px)" },
        },
        wiggle: {
          "0%,100%": { transform: "rotate(0deg)" },
          "15%": { transform: "rotate(-3deg)" },
          "30%": { transform: "rotate(2.5deg)" },
          "45%": { transform: "rotate(-2deg)" },
          "60%": { transform: "rotate(1.5deg)" },
          "75%": { transform: "rotate(-1deg)" },
          "90%": { transform: "rotate(0.5deg)" },
        },
        spin: {
          from: { transform: "rotate(0deg)" },
          to: { transform: "rotate(360deg)" },
        },
        fadeIn: { from: { opacity: "0" }, to: { opacity: "1" } },
        fadeInUp: {
          from: { opacity: "0", transform: "translateY(24px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        ctaPulse: {
          "0%,100%": { transform: "scale(1)" },
          "50%": { transform: "scale(1.05)" },
        },
        ctaShimmer: {
          to: { backgroundPosition: "200% 200%" },
        },
        "hint-breathe": {
          "0%,100%": {
            opacity: "0.55",
            transform: "translate(-50%) translateY(0)",
          },
          "50%": {
            opacity: "0.95",
            transform: "translate(-50%) translateY(-3px)",
          },
        },
      },
      animation: {
        float: "float 4s ease-in-out infinite",
        twinkle: "twinkle var(--dur,3s) var(--delay,0s) infinite ease-in-out",
        shimmer: "shimmer 4.5s linear infinite",
        bounce2: "bounce2 2s infinite",
        wiggle: "wiggle 1.8s ease-in-out infinite",
        "spin-slow": "spin 24s linear infinite",
        fadeIn: "fadeIn 1s ease forwards",
        fadeInUp: "fadeInUp 0.9s cubic-bezier(0.25,0.46,0.45,0.94) forwards",
        cta: "ctaPulse 2s ease-in-out infinite, ctaShimmer 4s linear infinite",
        "hint-breathe": "hint-breathe 3.6s ease-in-out infinite",
      },
      transitionTimingFunction: {
        "out-quad": "cubic-bezier(0.25,0.46,0.45,0.94)",
        "back-out": "cubic-bezier(0.175,0.885,0.32,1.275)",
      },
      maxWidth: {
        invite: "620px",
        card: "460px",
        polaroid: "400px",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};

export default config;
