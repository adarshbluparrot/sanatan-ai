import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./hooks/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg:           "#FDFBF7",
        surface:      "#F4EFE6",
        "surface-2":  "#EDE5D4",
        espresso:     "#1A0F05",
        "brown-700":  "#3D2B1A",
        "brown-600":  "#5C4033",
        "brown-500":  "#7A5C42",
        "brown-400":  "#9A7A5A",
        "brown-300":  "#BDA58A",
        gold:         "#C59B27",
        "gold-light": "#E2C373",
        "gold-dim":   "rgba(197,155,39,0.12)",
        saffron:      "#E45B1A",
        maroon:       "#8B1A1A",
        "maroon-dim": "rgba(139,26,26,0.07)",
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        serif:   ['"Cormorant Garamond"', 'Georgia', 'serif'],
        cinzel:  ['"Cinzel"', 'serif'],
        sans:    ['"Inter"', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        none: "0px", sm: "0px", DEFAULT: "0px",
        md: "0px", lg: "0px", xl: "0px", "2xl": "0px",
        full: "9999px",
      },
      animation: {
        "orb-pulse":    "orbPulse 3s ease-in-out infinite",
        "orb-listening":"orbListening 1s ease-in-out infinite",
        "fade-in":      "fadeIn 0.8s ease forwards",
        "fade-in-up":   "fadeInUp 0.75s cubic-bezier(0.16,1,0.3,1) forwards",
        "float":        "float 8s ease-in-out infinite",
        "float-r":      "float 10s ease-in-out infinite reverse",
        "pulse-slow":   "pulse 4s ease-in-out infinite",
      },
      keyframes: {
        orbPulse: {
          "0%,100%": { transform:"scale(1)",    boxShadow:"0 0 24px rgba(228,91,26,0.25),inset 0 0 24px rgba(197,155,39,0.2)" },
          "50%":     { transform:"scale(1.06)", boxShadow:"0 0 48px rgba(228,91,26,0.5),inset 0 0 48px rgba(197,155,39,0.4)" },
        },
        orbListening: {
          "0%,100%": { transform:"scale(1)",   boxShadow:"0 0 32px rgba(228,91,26,0.45)" },
          "50%":     { transform:"scale(1.2)", boxShadow:"0 0 70px rgba(228,91,26,0.8)" },
        },
        fadeIn:   { "0%":{ opacity:"0" },                              "100%":{ opacity:"1" } },
        fadeInUp: { "0%":{ opacity:"0", transform:"translateY(28px)" },"100%":{ opacity:"1", transform:"translateY(0)" } },
        float:    { "0%,100%":{ transform:"translateY(0)" },           "50%":{ transform:"translateY(-10px)" } },
        pulse:    { "0%,100%":{ opacity:"0.4", transform:"scale(1)" }, "50%":{ opacity:"0.7", transform:"scale(1.06)" } },
      },
      boxShadow: {
        glass:          "0 8px 32px rgba(42,33,24,0.06)",
        "glass-hover":  "0 12px 40px rgba(197,155,39,0.14)",
        "maroon-glow":  "0 0 40px rgba(139,26,26,0.18)",
        "maroon-hover": "0 8px 32px rgba(139,26,26,0.16)",
        "gold-glow":    "0 0 60px rgba(197,155,39,0.2)",
      },
    },
  },
  plugins: [],
};
export default config;
