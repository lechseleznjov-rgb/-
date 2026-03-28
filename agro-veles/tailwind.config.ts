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
        background: "var(--background)",
        foreground: "var(--foreground)",
        card: {
          DEFAULT: "var(--card)",
          foreground: "var(--card-foreground)",
        },
        popover: {
          DEFAULT: "var(--popover)",
          foreground: "var(--popover-foreground)",
        },
        primary: {
          DEFAULT: "var(--primary)",
          foreground: "var(--primary-foreground)",
        },
        secondary: {
          DEFAULT: "var(--secondary)",
          foreground: "var(--secondary-foreground)",
        },
        muted: {
          DEFAULT: "var(--muted)",
          foreground: "var(--muted-foreground)",
        },
        accent: {
          DEFAULT: "var(--accent)",
          foreground: "var(--accent-foreground)",
        },
        destructive: {
          DEFAULT: "var(--destructive)",
          foreground: "var(--destructive-foreground)",
        },
        success: {
          DEFAULT: "var(--success)",
          soft: "var(--success-soft)",
        },
        warning: {
          DEFAULT: "var(--warning)",
          soft: "var(--warning-soft)",
        },
        info: {
          DEFAULT: "var(--info)",
          soft: "var(--info-soft)",
        },
        border: "var(--border)",
        input: "var(--input)",
        ring: "var(--ring)",
        canvas: "var(--canvas)",
        surface: {
          DEFAULT: "var(--surface)",
          soft: "var(--surface-soft)",
          muted: "var(--surface-muted)",
          contrast: "var(--surface-contrast)",
          overlay: "var(--surface-overlay)",
        },
        ink: {
          DEFAULT: "var(--ink)",
          soft: "var(--ink-soft)",
          muted: "var(--ink-muted)",
          inverse: "var(--ink-inverse)",
        },
        line: {
          DEFAULT: "var(--line)",
          strong: "var(--line-strong)",
        },
        olive: {
          DEFAULT: "var(--olive)",
          soft: "var(--olive-soft)",
          strong: "var(--olive-strong)",
        },
        emerald: {
          DEFAULT: "var(--emerald)",
          deep: "var(--emerald-deep)",
          soft: "var(--emerald-soft)",
        },
        gold: {
          DEFAULT: "var(--gold)",
          strong: "var(--gold-strong)",
          soft: "var(--gold-soft)",
        },
        night: {
          DEFAULT: "var(--night)",
          soft: "var(--night-soft)",
        },
        wheat: {
          DEFAULT: "var(--wheat)",
          soft: "var(--wheat-soft)",
        },
        offer: {
          bg: "var(--offer-bg)",
          border: "var(--offer-border)",
          text: "var(--offer-text)",
          accent: "var(--offer-accent)",
        },
        demand: {
          bg: "var(--demand-bg)",
          border: "var(--demand-border)",
          text: "var(--demand-text)",
          accent: "var(--demand-accent)",
        },
        partner: {
          bg: "var(--partner-bg)",
          border: "var(--partner-border)",
          text: "var(--partner-text)",
          accent: "var(--partner-accent)",
        },
        acceptance: {
          bg: "var(--acceptance-bg)",
          border: "var(--acceptance-border)",
          text: "var(--acceptance-text)",
        },
        brand: {
          50: "#DAFBE1",
          100: "#ACEEBB",
          200: "#7FD899",
          300: "#56D364",
          400: "#3FB950",
          500: "#2EA043",
          600: "#238636",
          700: "#1F6F3B",
          800: "#1A5F34",
          900: "#144D2B",
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      maxWidth: {
        shell: "1720px",
      },
      fontFamily: {
        sans: ["Manrope", "Segoe UI", "system-ui", "sans-serif"],
        display: ["Sora", "Manrope", "Segoe UI", "sans-serif"],
        mono: ["JetBrains Mono", "SF Mono", "monospace"],
      },
      boxShadow: {
        panel: "0 22px 60px rgba(17, 17, 17, 0.06)",
        soft: "0 14px 36px rgba(17, 17, 17, 0.05)",
        strong: "0 24px 80px rgba(17, 17, 17, 0.18)",
        glow: "0 12px 32px rgba(34, 197, 94, 0.18)",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};

export default config;
