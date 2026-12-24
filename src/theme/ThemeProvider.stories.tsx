import type { Meta, StoryObj } from '@storybook/react';
import { ThemeProvider, useTheme, type ThemeMode } from './ThemeProvider';

const ThemeDemo = () => {
  const { theme, resolvedTheme, setTheme, toggleTheme } = useTheme();
  const modes: ThemeMode[] = ['light', 'dark', 'system'];

  return (
    <div className="max-w-md space-y-4 rounded-lg border border-border bg-surface-elevated p-6 shadow-md">
      <div className="space-y-1">
        <h2 className="text-lg font-semibold text-foreground">Kieera Theme Switcher</h2>
        <p className="text-sm text-foreground-muted">
          Selected mode: <strong className="text-foreground">{theme}</strong> · Resolved:{' '}
          <strong className="text-foreground">{resolvedTheme}</strong>
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        {modes.map((mode) => (
          <button
            key={mode}
            type="button"
            onClick={() => setTheme(mode)}
            className={`rounded-md border px-3 py-1.5 text-sm font-medium capitalize transition-colors ${
              theme === mode
                ? 'border-primary-600 bg-primary-600 text-white'
                : 'border-border bg-surface-subtle text-foreground hover:bg-surface-muted'
            }`}
          >
            {mode}
          </button>
        ))}
        <button
          type="button"
          onClick={toggleTheme}
          className="rounded-md border border-border-strong bg-surface px-3 py-1.5 text-sm font-medium text-foreground hover:bg-surface-muted"
        >
          Toggle
        </button>
      </div>
    </div>
  );
};

const meta: Meta<typeof ThemeProvider> = {
  title: 'Foundation/ThemeProvider',
  component: ThemeProvider,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Manages `light`, `dark`, and `system` color modes via CSS variables and `data-theme` / `.dark` class synchronization.',
      },
    },
  },
};

export default meta;
type Story = StoryObj<typeof ThemeProvider>;

export const Interactive: Story = {
  render: () => <ThemeDemo />,
};
