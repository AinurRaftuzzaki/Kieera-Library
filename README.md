# Kieera Library

An accessible, dark-mode-ready React 18 + TypeScript UI component library powered by Tailwind CSS and CSS-variable design tokens, documented with Storybook 8.

[![CI](https://img.shields.io/badge/CI-GitHub%20Actions-2088FF?logo=githubactions&logoColor=white)](.github/workflows/ci.yml)
[![TypeScript](https://img.shields.io/badge/TypeScript-Strict-3178C6?logo=typescript&logoColor=white)](tsconfig.json)
[![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=black)](package.json)
[![Storybook](https://img.shields.io/badge/Storybook-8-FF4785?logo=storybook&logoColor=white)](.storybook/main.ts)

---

## Live Demo

- **Storybook Documentation**: `https://github.com/AinurRaftuzzaki/Kieera-Library.git/`
  *(Otomatis ter-deploy ke GitHub Pages melalui workflow [deploy-storybook.yml](.github/workflows/deploy-storybook.yml) setiap push ke branch `main`.)*

---

## Preview

### Getting Started & Dark Mode
![Kieera Library Getting Started](./src/docs/Started.png)

### Button Component
![Kieera Library Button](./src/docs/Button.png)

### Avatar Component
![Kieera Library Avatar](./src/docs/Avatar.png)

---

## Why Kieera Library?

Kieera Library dibangun dari nol untuk menghadirkan fondasi UI component library modern yang:

1. **Zero Heavy UI Dependencies** — Tidak bergantung pada MUI, Chakra, atau library UI besar lain; hanya `clsx` dan `class-variance-authority`.
2. **Accessible by Default** — Memenuhi standar WAI-ARIA (focus trap pada Modal, keyboard navigation pada Tabs & Accordion, `aria-invalid` + `role="alert"` pada form controls, visible focus ring, serta kontras minimal WCAG AA).
3. **CSS-Variable Design Tokens** — Seluruh warna (`50–900`), spacing, radius, shadow, dan tipografi didefinisikan dengan CSS variables sehingga theming & dark mode bekerja tanpa recompiling CSS.
4. **Developer Experience** — React 18 `forwardRef` dengan dukungan props HTML native, tree-shakeable ESM/CJS output, serta unit test dan dokumentasi Storybook di setiap komponen.

---

## Installation

```bash
npm install kieera-library
```

Pastikan `react` dan `react-dom` (`^18.0.0`) sudah terpasang di project kamu.

---

## Quick Start

1. Import stylesheet design tokens di root aplikasi:

```tsx
import 'kieera-library/styles.css';
```

2. Bungkus aplikasi dengan `ThemeProvider` dan gunakan komponen dari `kieera-library`:

```tsx
import { ThemeProvider, ToastProvider, Button, Input } from 'kieera-library';

export function App() {
  return (
    <ThemeProvider defaultTheme="system">
      <ToastProvider position="top-right">
        <form className="space-y-4 p-6">
          <Input label="Email" placeholder="you@example.com" />
          <Button variant="solid">Submit</Button>
        </form>
      </ToastProvider>
    </ThemeProvider>
  );
}
```

---

## Component List

| Category | Component | Highlights |
| --- | --- | --- |
| **Theme** | `ThemeProvider`, `useTheme` | Mode `light`, `dark`, `system` + persistensi `localStorage` |
| **Form Controls** | `Button` | Variant `solid`, `outline`, `ghost`, `danger`; `sm`/`md`/`lg`; `loading`, `leftIcon`, `rightIcon` |
| | `Input` | `label`, `helperText`, `error`, `leftAddon`, `rightAddon` |
| | `Textarea` | `label`, `helperText`, `error`, `resize` control |
| | `Select` | `label`, `helperText`, `error`, `options` array atau `<option>` children |
| | `Checkbox` | `label`, `description`, `error`, dukungan `indeterminate` |
| | `Radio`, `RadioGroup` | Standalone atau group (`role="radiogroup"`), orientasi `vertical`/`horizontal` |
| | `Switch` | `role="switch"`, dukungan Space key, `onCheckedChange` |
| **Overlay & Feedback** | `Modal` | Portal, focus trap, tutup dengan `Esc` & klik overlay, restore focus |
| | `Toast`, `ToastProvider`, `useToast` | Queue (`maxToasts`), auto-dismiss (pause on hover), variant `info`/`success`/`warning`/`danger` |
| | `Tooltip` | Hover delay, keyboard focus, dismiss dengan `Esc`, 4 `placement` |
| | `Spinner` | `role="status"`, screen-reader label, ukuran `xs`–`xl` |
| | `Skeleton` | Variant `text` (multi-line), `circular`, `rectangular`, `rounded` |
| **Navigation & Disclosure** | `Tabs`, `TabList`, `Tab`, `TabPanel` | Arrow/Home/End navigation, variant `line` & `pill`, horizontal & vertical |
| | `Accordion`, `AccordionItem`, `AccordionTrigger`, `AccordionContent` | Mode `single` & `multiple`, keyboard navigation |
| **Data Display** | `Table` | Generic `<T>`, sorting (`asc`/`desc`), empty state, loading skeleton |
| | `Badge` | Variant warna + tone `soft`/`solid`/`outline` + status `dot` |
| | `Avatar` | Image dengan fallback inisial otomatis + status indicator |

---

## Theming Guide

Semua token berada di [`src/styles/tokens.css`](src/styles/tokens.css) dan dipetakan ke Tailwind di [`tailwind.config.ts`](tailwind.config.ts):

- **Color Scales (`50–900`)**: `primary`, `secondary`, `success`, `warning`, `danger`, `neutral`
- **Semantic Tokens**: `--kieera-surface*`, `--kieera-fg*`, `--kieera-border*`, `--kieera-ring`
- **Layout & Typography**: `--kieera-space-*`, `--kieera-radius-*`, `--kieera-shadow-*`, `--kieera-font-*`, `--kieera-text-*`

Untuk mengganti warna utama, override CSS variables setelah mengimpor `kieera-library/styles.css`:

```css
:root {
  --kieera-color-primary-600: 37 99 235;
  --kieera-color-primary-700: 29 78 216;
}
```

---

## Running Storybook, Tests & Build

```bash
# Menjalankan Storybook secara lokal (http://localhost:6006)
npm run dev

# Build static Storybook
npm run build:storybook

# Menjalankan unit test (Vitest + React Testing Library)
npm run test

# Typecheck, ESLint, dan Prettier check
npm run typecheck
npm run lint
npm run format:check

# Build library (ESM, CJS, .d.ts, dan styles.css)
npm run build
```

---

## GitHub Pages Deployment

1. Push repository ini ke GitHub pada branch `main`.
2. Buka **Settings → Pages → Build and deployment → Source** dan pilih **GitHub Actions**.
3. Workflow [`deploy-storybook.yml`](.github/workflows/deploy-storybook.yml) akan otomatis mem-build Storybook dan men-deploy ke GitHub Pages.

---

## License

MIT
