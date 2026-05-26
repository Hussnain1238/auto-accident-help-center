import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Auto Accident Help Center brand tokens extracted from the source Elementor kit (elementor-kit-12)
        primary: "#D1D03D",     // yellow-green – used for buttons, hero CTA, dropdown bg, step circles
        secondary: "#B7C25B",   // olive – used on button hover & link list text
        text: "#343434",        // body / heading text color
        ink: "#000000",
        canvas: "#FFFFFF",
        panel: "#F1F1F1",       // "Who Auto Accident Help Center Treats" card backgrounds
        panelSoft: "#FCFCFC",   // footer background
        border: "#EEEEEE",      // copyright top border
      },
      fontFamily: {
        sans: ['"Montserrat"', "sans-serif"],
      },
      maxWidth: {
        container: "1140px", // Elementor default container content width
      },
      borderRadius: {
        card: "10px",
      },
      boxShadow: {
        cta: "0 0 10px 0 rgb(0 0 0 / 0.14)",
      },
      keyframes: {
        // smooth fade-in used for sections on initial render to match the original LP feel
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(8px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        fadeUp: "fadeUp 0.5s ease-out both",
      },
    },
  },
  plugins: [],
};

export default config;
