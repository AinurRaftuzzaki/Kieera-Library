import type { Config } from 'tailwindcss';

const colorScale = (name: string) => ({
  50: `rgb(var(--kieera-color-${name}-50) / <alpha-value>)`,
  100: `rgb(var(--kieera-color-${name}-100) / <alpha-value>)`,
  200: `rgb(var(--kieera-color-${name}-200) / <alpha-value>)`,
  300: `rgb(var(--kieera-color-${name}-300) / <alpha-value>)`,
  400: `rgb(var(--kieera-color-${name}-400) / <alpha-value>)`,
  500: `rgb(var(--kieera-color-${name}-500) / <alpha-value>)`,
  600: `rgb(var(--kieera-color-${name}-600) / <alpha-value>)`,
  700: `rgb(var(--kieera-color-${name}-700) / <alpha-value>)`,
  800: `rgb(var(--kieera-color-${name}-800) / <alpha-value>)`,
  900: `rgb(var(--kieera-color-${name}-900) / <alpha-value>)`,
});

const config: Config = {
  content: ['./src/**/*.{ts,tsx}', './.storybook/**/*.{ts,tsx}'],
  darkMode: ['class', '[data-theme="dark"]'],
  theme: {
    extend: {
      colors: {
        primary: colorScale('primary'),
        secondary: colorScale('secondary'),
        success: colorScale('success'),
        warning: colorScale('warning'),
        danger: colorScale('danger'),
        neutral: colorScale('neutral'),
        surface: {
          DEFAULT: 'rgb(var(--kieera-surface) / <alpha-value>)',
          subtle: 'rgb(var(--kieera-surface-subtle) / <alpha-value>)',
          muted: 'rgb(var(--kieera-surface-muted) / <alpha-value>)',
          elevated: 'rgb(var(--kieera-surface-elevated) / <alpha-value>)',
        },
        foreground: {
          DEFAULT: 'rgb(var(--kieera-fg) / <alpha-value>)',
          muted: 'rgb(var(--kieera-fg-muted) / <alpha-value>)',
          subtle: 'rgb(var(--kieera-fg-subtle) / <alpha-value>)',
          inverse: 'rgb(var(--kieera-fg-inverse) / <alpha-value>)',
        },
        border: {
          DEFAULT: 'rgb(var(--kieera-border) / <alpha-value>)',
          strong: 'rgb(var(--kieera-border-strong) / <alpha-value>)',
        },
        ring: 'rgb(var(--kieera-ring) / <alpha-value>)',
      },
      spacing: {
        xs: 'var(--kieera-space-xs)',
        sm: 'var(--kieera-space-sm)',
        md: 'var(--kieera-space-md)',
        lg: 'var(--kieera-space-lg)',
        xl: 'var(--kieera-space-xl)',
        '2xl': 'var(--kieera-space-2xl)',
      },
      borderRadius: {
        none: 'var(--kieera-radius-none)',
        sm: 'var(--kieera-radius-sm)',
        md: 'var(--kieera-radius-md)',
        lg: 'var(--kieera-radius-lg)',
        xl: 'var(--kieera-radius-xl)',
        full: 'var(--kieera-radius-full)',
      },
      boxShadow: {
        sm: 'var(--kieera-shadow-sm)',
        md: 'var(--kieera-shadow-md)',
        lg: 'var(--kieera-shadow-lg)',
        xl: 'var(--kieera-shadow-xl)',
      },
      fontFamily: {
        sans: ['var(--kieera-font-sans)'],
        mono: ['var(--kieera-font-mono)'],
      },
      fontSize: {
        xs: ['var(--kieera-text-xs)', { lineHeight: 'var(--kieera-leading-xs)' }],
        sm: ['var(--kieera-text-sm)', { lineHeight: 'var(--kieera-leading-sm)' }],
        base: ['var(--kieera-text-base)', { lineHeight: 'var(--kieera-leading-base)' }],
        lg: ['var(--kieera-text-lg)', { lineHeight: 'var(--kieera-leading-lg)' }],
        xl: ['var(--kieera-text-xl)', { lineHeight: 'var(--kieera-leading-xl)' }],
        '2xl': ['var(--kieera-text-2xl)', { lineHeight: 'var(--kieera-leading-2xl)' }],
      },
    },
  },
  plugins: [],
};

export default config;
