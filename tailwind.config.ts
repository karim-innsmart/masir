import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // RAM brand-inspired palette
        ram: {
          red: "#C8102E",
          burgundy: "#7E1C2D",
          gold: "#C8A248",
          sand: "#F5EFE2",
          ink: "#0E1525",
          night: "#0A1020"
        },
        onda: {
          teal: "#0F8B8D",
          sky: "#7CC2E5"
        },
        glass: {
          light: "rgba(255,255,255,0.08)",
          mid: "rgba(255,255,255,0.14)"
        }
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "Georgia", "serif"]
      },
      backgroundImage: {
        "ram-gradient":
          "radial-gradient(1200px 600px at 10% 0%, rgba(200,16,46,0.35), transparent 50%), radial-gradient(900px 600px at 90% 10%, rgba(200,162,72,0.28), transparent 55%), linear-gradient(180deg, #0A1020 0%, #0E1525 100%)",
        "card-gradient":
          "linear-gradient(180deg, rgba(255,255,255,0.10) 0%, rgba(255,255,255,0.04) 100%)",
        "noise":
          "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.06 0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\")"
      },
      boxShadow: {
        glow: "0 10px 40px -10px rgba(200,16,46,0.55)",
        soft: "0 8px 30px rgba(0,0,0,0.20)"
      },
      animation: {
        shimmer: "shimmer 2.4s linear infinite",
        float: "float 6s ease-in-out infinite",
        "pulse-slow": "pulse 3.5s ease-in-out infinite"
      },
      keyframes: {
        shimmer: {
          "0%": { backgroundPosition: "-400px 0" },
          "100%": { backgroundPosition: "400px 0" }
        },
        float: {
          "0%,100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-6px)" }
        }
      }
    }
  },
  plugins: []
};

export default config;
