import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        crm: {
          bg: "#0B0F17",
          card: "#111726",
          "card-hover": "#172033",
          border: "#1E293B",
          "border-light": "#334155",
          accent: "#3B82F6",
          "accent-hover": "#2563EB",
          sidebar: "#0F172A",
          muted: "#94A3B8",
          text: "#F8FAFC",
        },
        status: {
          active: "#10B981",
          inactive: "#EF4444",
          prospect: "#3B82F6",
          lead: "#F59E0B",
          archive: "#6B7280",
        }
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
