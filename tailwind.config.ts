import type { Config } from "tailwindcss";

/**
 * Landing palette — a deliberate subset of the app's design tokens
 * (`frontend/tailwind.config.ts`). The values must stay identical to the app so
 * a visitor moving between the marketing host and the app host sees one product.
 * Add a token here only if the landing actually needs it; never introduce a raw
 * hex value or a Tailwind palette colour (`red-*`, `slate-*`, …) in a component.
 */
const config: Config = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        app: "var(--color-bg)",
        bg: "var(--color-bg)",
        surface: "var(--color-surface)",
        raised: "var(--color-surface-raised)",
        subtle: "var(--color-surface-subtle)",
        "surface-subtle": "var(--color-surface-subtle)",
        line: "var(--color-border)",
        "line-strong": "var(--color-border-strong)",
        ink: "var(--color-text)",
        secondary: "var(--color-text-secondary)",
        "ink-secondary": "var(--color-text-secondary)",
        muted: "var(--color-text-muted)",
        "ink-muted": "var(--color-text-muted)",
        brand: {
          DEFAULT: "var(--color-primary)",
          hover: "var(--color-primary-hover)",
          pressed: "var(--color-primary-pressed)",
          subtle: "var(--color-primary-subtle)",
          border: "var(--color-primary-border)",
        },
        primary: "var(--color-primary)",
        "primary-hover": "var(--color-primary-hover)",
        "primary-pressed": "var(--color-primary-pressed)",
        "on-primary": "var(--color-on-primary)",
        "primary-subtle": "var(--color-primary-subtle)",
        "primary-border": "var(--color-primary-border)",
        success: "var(--color-success)",
        "success-subtle": "var(--color-success-subtle)",
        "success-border": "var(--color-success-border)",
        warning: "var(--color-warning)",
        "warning-subtle": "var(--color-warning-subtle)",
        "warning-border": "var(--color-warning-border)",
        danger: "var(--color-error)",
        info: "var(--color-info)",
        "info-subtle": "var(--color-info-subtle)",
        "info-border": "var(--color-info-border)",
      },
      fontFamily: {
        sans: ["var(--font-fa)", "var(--font-en)", "sans-serif"],
        fa: ["var(--font-fa)", "sans-serif"],
        en: ["var(--font-en)", "sans-serif"],
      },
      borderRadius: {
        sm: "var(--radius-sm)",
        md: "var(--radius-md)",
        lg: "var(--radius-lg)",
        xl: "var(--radius-xl)",
      },
      transitionTimingFunction: {
        "out-strong": "var(--ease-out)",
        "in-out-strong": "var(--ease-in-out)",
      },
    },
  },
  plugins: [],
};

export default config;
