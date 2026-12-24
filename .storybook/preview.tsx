import React from 'react';
import type { Preview } from '@storybook/react';
import '../src/styles/index.css';
import { ThemeProvider, useTheme, type ThemeMode } from '../src/theme/ThemeProvider';

const ThemeSync: React.FC<{ theme: ThemeMode; children: React.ReactNode }> = ({
  theme,
  children,
}) => {
  const { setTheme } = useTheme();

  React.useEffect(() => {
    setTheme(theme);
  }, [theme, setTheme]);

  return (
    <div className="min-h-[120px] bg-surface p-4 text-foreground transition-colors">
      {children}
    </div>
  );
};

const preview: Preview = {
  globalTypes: {
    theme: {
      name: 'Theme',
      description: 'Global theme mode for Kieera Library',
      defaultValue: 'light',
      toolbar: {
        icon: 'mirror',
        items: [
          { value: 'light', icon: 'sun', title: 'Light' },
          { value: 'dark', icon: 'moon', title: 'Dark' },
          { value: 'system', icon: 'browser', title: 'System' },
        ],
        dynamicTitle: true,
      },
    },
  },
  decorators: [
    (Story, context) => {
      const selectedTheme = (context.globals.theme as ThemeMode | undefined) ?? 'light';
      return (
        <ThemeProvider defaultTheme={selectedTheme} storageKey="kieera-storybook-theme">
          <ThemeSync theme={selectedTheme}>
            <Story />
          </ThemeSync>
        </ThemeProvider>
      );
    },
  ],
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    a11y: {
      test: 'todo',
    },
  },
};

export default preview;
