import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type FC,
  type ReactNode,
} from 'react';

export type ThemeMode = 'light' | 'dark' | 'system';
export type ResolvedTheme = 'light' | 'dark';

export interface ThemeContextValue {
  /** User-selected theme preference ('light' | 'dark' | 'system'). */
  theme: ThemeMode;
  /** Actual applied theme ('light' | 'dark') after resolving 'system'. */
  resolvedTheme: ResolvedTheme;
  /** Updates the active theme preference and persists it to storage. */
  setTheme: (theme: ThemeMode) => void;
  /** Cycles between 'light' and 'dark' based on the current resolved theme. */
  toggleTheme: () => void;
}

export interface ThemeProviderProps {
  children: ReactNode;
  /** Initial theme when no stored preference exists. Defaults to 'system'. */
  defaultTheme?: ThemeMode;
  /** LocalStorage key used to persist theme selection. Defaults to 'kieera-theme'. */
  storageKey?: string;
  /** Optional target element for `data-theme` and `.dark` class. Defaults to `document.documentElement`. */
  targetElement?: HTMLElement | null;
}

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

const DARK_MEDIA_QUERY = '(prefers-color-scheme: dark)';

function getSystemTheme(): ResolvedTheme {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return 'light';
  }
  return window.matchMedia(DARK_MEDIA_QUERY).matches ? 'dark' : 'light';
}

function readStoredTheme(storageKey: string): ThemeMode | null {
  if (typeof window === 'undefined') {
    return null;
  }
  try {
    const value = window.localStorage.getItem(storageKey);
    if (value === 'light' || value === 'dark' || value === 'system') {
      return value;
    }
    return null;
  } catch {
    return null;
  }
}

function writeStoredTheme(storageKey: string, theme: ThemeMode): void {
  if (typeof window === 'undefined') {
    return;
  }
  try {
    window.localStorage.setItem(storageKey, theme);
  } catch {
    // Ignore storage quota or privacy-mode errors
  }
}

/**
 * Provides theme state (`light`, `dark`, `system`) and synchronizes CSS variable
 * attributes (`data-theme` and `.dark` class) on the target root element.
 */
export const ThemeProvider: FC<ThemeProviderProps> = ({
  children,
  defaultTheme = 'system',
  storageKey = 'kieera-theme',
  targetElement,
}) => {
  const [theme, setThemeState] = useState<ThemeMode>(() => {
    return readStoredTheme(storageKey) ?? defaultTheme;
  });

  const [systemTheme, setSystemTheme] = useState<ResolvedTheme>(() => getSystemTheme());

  const resolvedTheme: ResolvedTheme = theme === 'system' ? systemTheme : theme;

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return;
    }
    const mediaQuery = window.matchMedia(DARK_MEDIA_QUERY);
    const handleChange = (event: MediaQueryListEvent) => {
      setSystemTheme(event.matches ? 'dark' : 'light');
    };

    setSystemTheme(mediaQuery.matches ? 'dark' : 'light');
    mediaQuery.addEventListener('change', handleChange);
    return () => {
      mediaQuery.removeEventListener('change', handleChange);
    };
  }, []);

  useEffect(() => {
    if (typeof document === 'undefined') {
      return;
    }
    const root = targetElement ?? document.documentElement;
    root.setAttribute('data-theme', resolvedTheme);
    root.classList.toggle('dark', resolvedTheme === 'dark');
  }, [resolvedTheme, targetElement]);

  const setTheme = useCallback(
    (nextTheme: ThemeMode) => {
      setThemeState(nextTheme);
      writeStoredTheme(storageKey, nextTheme);
    },
    [storageKey]
  );

  const toggleTheme = useCallback(() => {
    setTheme(resolvedTheme === 'dark' ? 'light' : 'dark');
  }, [resolvedTheme, setTheme]);

  const value = useMemo<ThemeContextValue>(
    () => ({
      theme,
      resolvedTheme,
      setTheme,
      toggleTheme,
    }),
    [theme, resolvedTheme, setTheme, toggleTheme]
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
};

/**
 * Accesses the active Kieera theme context. Must be used inside `ThemeProvider`.
 */
export function useTheme(): ThemeContextValue {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}
