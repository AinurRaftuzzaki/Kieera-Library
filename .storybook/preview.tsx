import React from 'react';
import { DocsContainer, type DocsContainerProps } from '@storybook/blocks';
import type { Preview } from '@storybook/react';
import { themes } from '@storybook/theming';
import '../src/styles/index.css';
import './preview.css';
import { ThemeProvider, useTheme, type ThemeMode } from '../src/theme/ThemeProvider';

const ThemeSync: React.FC<{ theme: ThemeMode; children: React.ReactNode }> = ({
  theme,
  children,
}) => {
  const { setTheme } = useTheme();

  React.useEffect(() => {
    setTheme(theme);
  }, [theme, setTheme]);

  return <>{children}</>;
};

const ThemedDocsContainer: React.FC<DocsContainerProps> = ({ children, context }) => {
  const storyContext = context as unknown as {
    store?: { userGlobals?: { globals?: { theme?: ThemeMode } } };
  };
  const selectedTheme: ThemeMode =
    storyContext.store?.userGlobals?.globals?.theme ?? 'light';

  const [isSystemDark, setIsSystemDark] = React.useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-color-scheme: dark)').matches
      : false
  );

  React.useEffect(() => {
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const onChange = (e: MediaQueryListEvent) => setIsSystemDark(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const isDark = selectedTheme === 'dark' || (selectedTheme === 'system' && isSystemDark);

  return (
    <ThemeProvider defaultTheme={selectedTheme} storageKey="kieera-storybook-theme">
      <ThemeSync theme={selectedTheme}>
        <DocsContainer context={context} theme={isDark ? themes.dark : themes.light}>
          {children}
        </DocsContainer>
      </ThemeSync>
    </ThemeProvider>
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
            <div className="min-h-[120px] bg-surface p-4 text-foreground transition-colors">
              <Story />
            </div>
          </ThemeSync>
        </ThemeProvider>
      );
    },
  ],
  parameters: {
    options: {
      storySort: {
        order: ['Getting Started', 'Foundation', 'Components'],
      },
    },
    docs: {
      container: ThemedDocsContainer,
    },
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
