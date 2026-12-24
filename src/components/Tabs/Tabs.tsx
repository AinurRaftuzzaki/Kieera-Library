import {
  createContext,
  forwardRef,
  useCallback,
  useContext,
  useId,
  useState,
  type ButtonHTMLAttributes,
  type HTMLAttributes,
  type KeyboardEvent,
} from 'react';
import { cn } from '@/utils/cn';

export type TabsVariant = 'line' | 'pill';
export type TabsOrientation = 'horizontal' | 'vertical';

interface TabsContextValue {
  baseId: string;
  activeValue: string;
  setActiveValue: (value: string) => void;
  variant: TabsVariant;
  orientation: TabsOrientation;
}

const TabsContext = createContext<TabsContextValue | undefined>(undefined);

function useTabsContext(): TabsContextValue {
  const ctx = useContext(TabsContext);
  if (!ctx) {
    throw new Error('Tabs compound components must be used within <Tabs>');
  }
  return ctx;
}

export interface TabsProps extends HTMLAttributes<HTMLDivElement> {
  /** Controlled active tab value. */
  value?: string;
  /** Initial active tab value for uncontrolled usage. */
  defaultValue?: string;
  /** Callback fired when the active tab changes. */
  onValueChange?: (value: string) => void;
  /** Visual style of the tab list. Defaults to 'line'. */
  variant?: TabsVariant;
  /** Keyboard navigation & layout orientation. Defaults to 'horizontal'. */
  orientation?: TabsOrientation;
}

/**
 * Accessible Tabs container managing active tab state and ARIA relationships.
 */
export const Tabs = forwardRef<HTMLDivElement, TabsProps>(
  (
    {
      value,
      defaultValue = '',
      onValueChange,
      variant = 'line',
      orientation = 'horizontal',
      className,
      children,
      ...props
    },
    ref
  ) => {
    const baseId = useId();
    const [internalValue, setInternalValue] = useState(defaultValue);
    const isControlled = value !== undefined;
    const activeValue = isControlled ? value : internalValue;

    const setActiveValue = useCallback(
      (next: string) => {
        if (!isControlled) {
          setInternalValue(next);
        }
        onValueChange?.(next);
      },
      [isControlled, onValueChange]
    );

    return (
      <TabsContext.Provider value={{ baseId, activeValue, setActiveValue, variant, orientation }}>
        <div
          ref={ref}
          className={cn(
            'flex',
            orientation === 'vertical' ? 'flex-row gap-6' : 'flex-col gap-3',
            className
          )}
          {...props}
        >
          {children}
        </div>
      </TabsContext.Provider>
    );
  }
);
Tabs.displayName = 'Tabs';

export type TabListProps = HTMLAttributes<HTMLDivElement>;

/**
 * Container for `Tab` triggers implementing `role="tablist"` and arrow-key navigation.
 */
export const TabList = forwardRef<HTMLDivElement, TabListProps>(
  ({ className, onKeyDown, children, ...props }, ref) => {
    const { variant, orientation } = useTabsContext();

    const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
      onKeyDown?.(event);
      if (event.defaultPrevented) return;

      const isHorizontal = orientation === 'horizontal';
      const nextKey = isHorizontal ? 'ArrowRight' : 'ArrowDown';
      const prevKey = isHorizontal ? 'ArrowLeft' : 'ArrowUp';

      if (![nextKey, prevKey, 'Home', 'End'].includes(event.key)) {
        return;
      }

      const tabs = Array.from(
        event.currentTarget.querySelectorAll<HTMLButtonElement>('[role="tab"]:not([disabled])')
      );
      if (tabs.length === 0) return;

      const currentIndex = tabs.indexOf(document.activeElement as HTMLButtonElement);
      let nextIndex = currentIndex;

      if (event.key === nextKey) {
        nextIndex = currentIndex === -1 ? 0 : (currentIndex + 1) % tabs.length;
      } else if (event.key === prevKey) {
        nextIndex = currentIndex <= 0 ? tabs.length - 1 : currentIndex - 1;
      } else if (event.key === 'Home') {
        nextIndex = 0;
      } else if (event.key === 'End') {
        nextIndex = tabs.length - 1;
      }

      event.preventDefault();
      const targetTab = tabs[nextIndex];
      targetTab?.focus();
      targetTab?.click();
    };

    return (
      <div
        ref={ref}
        role="tablist"
        aria-orientation={orientation}
        tabIndex={-1}
        onKeyDown={handleKeyDown}
        className={cn(
          'flex',
          orientation === 'vertical' ? 'flex-col' : 'flex-row items-center',
          variant === 'line' &&
            (orientation === 'vertical'
              ? 'border-r border-border pr-2'
              : 'gap-1 border-b border-border'),
          variant === 'pill' && 'w-fit gap-1 rounded-lg bg-surface-muted p-1',
          className
        )}
        {...props}
      >
        {children}
      </div>
    );
  }
);
TabList.displayName = 'TabList';

export interface TabProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Unique value matching its corresponding `TabPanel`. */
  value: string;
}

/**
 * Individual tab trigger implementing `role="tab"` and roving `tabIndex`.
 */
export const Tab = forwardRef<HTMLButtonElement, TabProps>(
  ({ value, disabled, className, onClick, children, ...props }, ref) => {
    const { baseId, activeValue, setActiveValue, variant, orientation } = useTabsContext();
    const isSelected = activeValue === value;

    const tabId = `${baseId}-tab-${value}`;
    const panelId = `${baseId}-panel-${value}`;

    return (
      <button
        ref={ref}
        id={tabId}
        type="button"
        role="tab"
        aria-selected={isSelected}
        aria-controls={panelId}
        tabIndex={isSelected ? 0 : -1}
        disabled={disabled}
        onClick={(event) => {
          onClick?.(event);
          if (!disabled) {
            setActiveValue(value);
          }
        }}
        className={cn(
          'inline-flex items-center justify-center whitespace-nowrap px-3 py-2 text-sm font-medium transition-colors',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 focus-visible:ring-offset-surface',
          'disabled:pointer-events-none disabled:opacity-40',
          variant === 'line' &&
            orientation === 'horizontal' &&
            (isSelected
              ? '-mb-px border-b-2 border-primary-600 text-primary-600 dark:border-primary-400 dark:text-primary-400'
              : 'border-b-2 border-transparent text-foreground-muted hover:text-foreground'),
          variant === 'line' &&
            orientation === 'vertical' &&
            (isSelected
              ? '-mr-px border-r-2 border-primary-600 text-primary-600 dark:border-primary-400 dark:text-primary-400'
              : 'border-r-2 border-transparent text-foreground-muted hover:text-foreground'),
          variant === 'pill' &&
            (isSelected
              ? 'rounded-md bg-surface text-foreground shadow-sm'
              : 'rounded-md text-foreground-muted hover:text-foreground'),
          className
        )}
        {...props}
      >
        {children}
      </button>
    );
  }
);
Tab.displayName = 'Tab';

export interface TabPanelProps extends HTMLAttributes<HTMLDivElement> {
  /** Unique value matching its corresponding `Tab`. */
  value: string;
}

/**
 * Content panel associated with a `Tab` via `aria-labelledby`.
 */
export const TabPanel = forwardRef<HTMLDivElement, TabPanelProps>(
  ({ value, className, children, ...props }, ref) => {
    const { baseId, activeValue } = useTabsContext();
    const isSelected = activeValue === value;

    const tabId = `${baseId}-tab-${value}`;
    const panelId = `${baseId}-panel-${value}`;

    if (!isSelected) {
      return null;
    }

    return (
      <div
        ref={ref}
        id={panelId}
        role="tabpanel"
        aria-labelledby={tabId}
        tabIndex={0}
        className={cn(
          'rounded-md text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
          className
        )}
        {...props}
      >
        {children}
      </div>
    );
  }
);
TabPanel.displayName = 'TabPanel';
