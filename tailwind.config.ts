import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Background colors
        background: "var(--bg-primary)",
        foreground: "var(--text-primary)",
        
        // Brand colors
        brand: {
          50: "var(--brand-50)",
          100: "var(--brand-100)",
          200: "var(--brand-200)",
          300: "var(--brand-300)",
          400: "var(--brand-400)",
          500: "var(--brand-500)",
          600: "var(--brand-600)",
          700: "var(--brand-700)",
          800: "var(--brand-800)",
          900: "var(--brand-900)",
          DEFAULT: "var(--brand-500)",
          hover: "var(--brand-600)",
        },
        
        // Semantic colors
        success: {
          DEFAULT: "var(--success)",
          50: "var(--success-50)",
          400: "var(--success-400)",
          500: "var(--success-500)",
          600: "var(--success-600)",
        },
        warning: {
          DEFAULT: "var(--warning)",
          50: "var(--warning-50)",
          400: "var(--warning-400)",
          500: "var(--warning-500)",
          600: "var(--warning-600)",
        },
        danger: {
          DEFAULT: "var(--danger)",
          50: "var(--danger-50)",
          400: "var(--danger-400)",
          500: "var(--danger-500)",
          600: "var(--danger-600)",
        },
        info: {
          DEFAULT: "var(--info)",
          50: "var(--info-50)",
          400: "var(--info-400)",
          500: "var(--info-500)",
          600: "var(--info-600)",
        },
        
        // UI colors
        border: "var(--border-default)",
        input: "var(--border-default)",
        ring: "var(--brand-500)",
        
        // shadcn/ui compatibility
        primary: {
          DEFAULT: "var(--brand-500)",
          foreground: "var(--text-primary)",
        },
        secondary: {
          DEFAULT: "var(--bg-elevated)",
          foreground: "var(--text-primary)",
        },
        destructive: {
          DEFAULT: "var(--danger-500)",
          foreground: "var(--text-primary)",
        },
        muted: {
          DEFAULT: "var(--bg-secondary)",
          foreground: "var(--text-muted)",
        },
        accent: {
          DEFAULT: "var(--bg-elevated)",
          foreground: "var(--text-primary)",
        },
        popover: {
          DEFAULT: "var(--bg-elevated)",
          foreground: "var(--text-primary)",
        },
        card: {
          DEFAULT: "var(--bg-elevated)",
          foreground: "var(--text-primary)",
        },
      },
      
      fontFamily: {
        sans: ["Inter", "system-ui", "-apple-system", "sans-serif"],
        mono: ["JetBrains Mono", "SF Mono", "Monaco", "monospace"],
      },
      
      fontSize: {
        "h1": ["2rem", { lineHeight: "2.5rem", letterSpacing: "-0.02em" }],
        "h2": ["1.5rem", { lineHeight: "2rem", letterSpacing: "-0.01em" }],
        "h3": ["1.25rem", { lineHeight: "1.75rem", letterSpacing: "-0.01em" }],
        "h4": ["1rem", { lineHeight: "1.5rem" }],
        "body": ["0.875rem", { lineHeight: "1.375rem" }],
        "body-sm": ["0.8125rem", { lineHeight: "1.25rem" }],
        "small": ["0.75rem", { lineHeight: "1.125rem", letterSpacing: "0.01em" }],
        "caption": ["0.6875rem", { lineHeight: "1rem", letterSpacing: "0.02em" }],
      },
      
      spacing: {
        "1": "0.25rem",   // 4px
        "2": "0.5rem",    // 8px
        "3": "0.75rem",   // 12px
        "4": "1rem",      // 16px
        "5": "1.25rem",   // 20px
        "6": "1.5rem",    // 24px
        "8": "2rem",      // 32px
        "10": "2.5rem",   // 40px
        "12": "3rem",     // 48px
        "16": "4rem",     // 64px
        "20": "5rem",     // 80px
        "24": "6rem",     // 96px
      },
      
      borderRadius: {
        none: "0",
        sm: "0.25rem",    // 4px
        DEFAULT: "0.375rem", // 6px
        md: "0.5rem",     // 8px
        lg: "0.625rem",   // 10px
        xl: "0.75rem",    // 12px
        "2xl": "1rem",    // 16px
        full: "9999px",
      },
      
      boxShadow: {
        "sm": "0 1px 2px 0 rgba(0, 0, 0, 0.3)",
        "DEFAULT": "0 1px 3px 0 rgba(0, 0, 0, 0.4), 0 1px 2px -1px rgba(0, 0, 0, 0.4)",
        "md": "0 4px 6px -1px rgba(0, 0, 0, 0.4), 0 2px 4px -2px rgba(0, 0, 0, 0.4)",
        "lg": "0 10px 15px -3px rgba(0, 0, 0, 0.4), 0 4px 6px -4px rgba(0, 0, 0, 0.4)",
        "xl": "0 20px 25px -5px rgba(0, 0, 0, 0.4), 0 8px 10px -6px rgba(0, 0, 0, 0.4)",
        "glow": "0 0 20px rgba(63, 185, 80, 0.3)",
        "glow-lg": "0 0 40px rgba(63, 185, 80, 0.4)",
      },
      
      animation: {
        "fade-in": "fadeIn 0.2s ease-out",
        "fade-out": "fadeOut 0.2s ease-out",
        "slide-in": "slideIn 0.2s ease-out",
        "slide-out": "slideOut 0.2s ease-out",
        "pulse-slow": "pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite",
      },
      
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        fadeOut: {
          "0%": { opacity: "1" },
          "100%": { opacity: "0" },
        },
        slideIn: {
          "0%": { transform: "translateY(10px)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
        slideOut: {
          "0%": { transform: "translateY(0)", opacity: "1" },
          "100%": { transform: "translateY(10px)", opacity: "0" },
        },
      },
      
      transitionDuration: {
        "50": "50ms",
        "100": "100ms",
        "150": "150ms",
        "200": "200ms",
        "300": "300ms",
        "400": "400ms",
        "500": "500ms",
      },
      
      transitionTimingFunction: {
        "ease-in-out-cubic": "cubic-bezier(0.65, 0, 0.35, 1)",
      },
      
      zIndex: {
        "dropdown": "1000",
        "sticky": "1020",
        "fixed": "1030",
        "modal-backdrop": "1040",
        "modal": "1050",
        "popover": "1060",
        "tooltip": "1070",
      },
      
      screens: {
        "xs": "480px",
        "sm": "640px",
        "md": "768px",
        "lg": "1024px",
        "xl": "1280px",
        "2xl": "1440px",
        "3xl": "1920px",
      },
      
      maxWidth: {
        "calculator": "520px",
        "orderbook": "800px",
        "content": "1200px",
      },
      
      minWidth: {
        "calculator": "320px",
      },
      
      height: {
        "header": "56px",
        "header-mobile": "48px",
        "results-bar": "64px",
        "bottom-nav": "56px",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};

export default config;
