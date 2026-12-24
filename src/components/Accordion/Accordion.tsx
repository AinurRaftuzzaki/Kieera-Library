import {
  createContext,
  forwardRef,
  useCallback,
  useContext,
  useId,
  useRef,
  useState,
  type ButtonHTMLAttributes,
  type HTMLAttributes,
  type KeyboardEvent,
} from 'react';
import { cn } from '@/utils/cn';

export type AccordionType = 'single' | 'multiple';

interface AccordionContextValue {
  baseId: string;
  openValues: string[];
  toggleValue: (value: string) => void;
  rootRef: React.RefObject<HTMLDivElement | null>;
}

interface AccordionItemContextValue {
  value: string;
  isOpen: boolean;
  disabled: boolean;
  triggerId: string;
  contentId: string;
}

const AccordionContext = createContext<AccordionContextValue | undefined>(undefined);
const AccordionItemContext = createContext<AccordionItemContextValue | undefined>(undefined);

function useAccordionContext(): AccordionContextValue {
  const ctx = useContext(AccordionContext);
  if (!ctx) {
    throw new Error('Accordion compound components must be used within <Accordion>');
  }
  return ctx;
}

function useAccordionItemContext(): AccordionItemContextValue {
  const ctx = useContext(AccordionItemContext);
  if (!ctx) {
    throw new Error('AccordionTrigger and AccordionContent must be used within <AccordionItem>');
  }
  return ctx;
}

export interface AccordionProps extends HTMLAttributes<HTMLDivElement> {
  /** Whether only one item or multiple items can be open at once. Defaults to 'single'. */
  type?: AccordionType;
  /** In 'single' mode, allows closing the currently open item. Defaults to true. */
  collapsible?: boolean;
  /** Controlled list of open item values. */
  value?: string[];
  /** Initial list of open item values for uncontrolled usage. */
  defaultValue?: string[];
  /** Callback fired when the list of open item values changes. */
  onValueChange?: (value: string[]) => void;
}

/**
 * Accessible Accordion container supporting single/multiple expansion and keyboard navigation.
 */
export const Accordion = forwardRef<HTMLDivElement, AccordionProps>(
  (
    {
      type = 'single',
      collapsible = true,
      value,
      defaultValue = [],
      onValueChange,
      className,
      children,
      ...props
    },
    ref
  ) => {
    const baseId = useId();
    const internalRef = useRef<HTMLDivElement | null>(null);
    const [internalValues, setInternalValues] = useState<string[]>(defaultValue);

    const isControlled = value !== undefined;
    const openValues = isControlled ? value : internalValues;

    const toggleValue = useCallback(
      (itemValue: string) => {
        const isOpen = openValues.includes(itemValue);
        let nextValues: string[];

        if (type === 'single') {
          if (isOpen) {
            nextValues = collapsible ? [] : openValues;
          } else {
            nextValues = [itemValue];
          }
        } else {
          nextValues = isOpen
            ? openValues.filter((v) => v !== itemValue)
            : [...openValues, itemValue];
        }

        if (!isControlled) {
          setInternalValues(nextValues);
        }
        onValueChange?.(nextValues);
      },
      [collapsible, isControlled, onValueChange, openValues, type]
    );

    const assignRefs = (node: HTMLDivElement | null) => {
      internalRef.current = node;
      if (typeof ref === 'function') {
        ref(node);
      } else if (ref) {
        ref.current = node;
      }
    };

    return (
      <AccordionContext.Provider value={{ baseId, openValues, toggleValue, rootRef: internalRef }}>
        <div
          ref={assignRefs}
          className={cn(
            'divide-y divide-border rounded-lg border border-border bg-surface',
            className
          )}
          {...props}
        >
          {children}
        </div>
      </AccordionContext.Provider>
    );
  }
);
Accordion.displayName = 'Accordion';

export interface AccordionItemProps extends HTMLAttributes<HTMLDivElement> {
  /** Unique identifier for this accordion item. */
  value: string;
  /** Disables toggling this item. */
  disabled?: boolean;
}

/**
 * Individual collapsible item within an `Accordion`.
 */
export const AccordionItem = forwardRef<HTMLDivElement, AccordionItemProps>(
  ({ value, disabled = false, className, children, ...props }, ref) => {
    const { baseId, openValues } = useAccordionContext();
    const isOpen = openValues.includes(value);
    const triggerId = `${baseId}-trigger-${value}`;
    const contentId = `${baseId}-content-${value}`;

    return (
      <AccordionItemContext.Provider value={{ value, isOpen, disabled, triggerId, contentId }}>
        <div
          ref={ref}
          data-state={isOpen ? 'open' : 'closed'}
          className={cn('px-4', className)}
          {...props}
        >
          {children}
        </div>
      </AccordionItemContext.Provider>
    );
  }
);
AccordionItem.displayName = 'AccordionItem';

export type AccordionTriggerProps = ButtonHTMLAttributes<HTMLButtonElement>;

/**
 * Interactive header button toggling the associated `AccordionContent`.
 */
export const AccordionTrigger = forwardRef<HTMLButtonElement, AccordionTriggerProps>(
  ({ className, onClick, onKeyDown, children, ...props }, ref) => {
    const { toggleValue, rootRef } = useAccordionContext();
    const { value, isOpen, disabled, triggerId, contentId } = useAccordionItemContext();

    const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
      onKeyDown?.(event);
      if (event.defaultPrevented || !rootRef.current) return;

      if (!['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(event.key)) {
        return;
      }

      const triggers = Array.from(
        rootRef.current.querySelectorAll<HTMLButtonElement>(
          '[data-kieera-accordion-trigger]:not([disabled])'
        )
      );
      if (triggers.length === 0) return;

      const currentIndex = triggers.indexOf(event.currentTarget);
      let nextIndex = currentIndex;

      if (event.key === 'ArrowDown') {
        nextIndex = (currentIndex + 1) % triggers.length;
      } else if (event.key === 'ArrowUp') {
        nextIndex = (currentIndex - 1 + triggers.length) % triggers.length;
      } else if (event.key === 'Home') {
        nextIndex = 0;
      } else if (event.key === 'End') {
        nextIndex = triggers.length - 1;
      }

      event.preventDefault();
      triggers[nextIndex]?.focus();
    };

    return (
      <button
        ref={ref}
        id={triggerId}
        type="button"
        data-kieera-accordion-trigger=""
        aria-expanded={isOpen}
        aria-controls={contentId}
        disabled={disabled}
        onClick={(event) => {
          onClick?.(event);
          if (!disabled) {
            toggleValue(value);
          }
        }}
        onKeyDown={handleKeyDown}
        className={cn(
          'flex w-full items-center justify-between gap-4 py-3.5 text-left text-sm font-medium text-foreground',
          'transition-colors hover:text-primary-600 dark:hover:text-primary-400',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 focus-visible:ring-offset-surface',
          'disabled:cursor-not-allowed disabled:opacity-50',
          className
        )}
        {...props}
      >
        <span>{children}</span>
        <svg
          className={cn(
            'h-4 w-4 shrink-0 text-foreground-muted transition-transform duration-200',
            isOpen && 'rotate-180'
          )}
          viewBox="0 0 20 20"
          fill="currentColor"
          aria-hidden="true"
        >
          <path
            fillRule="evenodd"
            d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"
            clipRule="evenodd"
          />
        </svg>
      </button>
    );
  }
);
AccordionTrigger.displayName = 'AccordionTrigger';

export type AccordionContentProps = HTMLAttributes<HTMLDivElement>;

/**
 * Collapsible content region associated with an `AccordionTrigger`.
 */
export const AccordionContent = forwardRef<HTMLDivElement, AccordionContentProps>(
  ({ className, children, ...props }, ref) => {
    const { isOpen, triggerId, contentId } = useAccordionItemContext();

    if (!isOpen) {
      return null;
    }

    return (
      <div
        ref={ref}
        id={contentId}
        role="region"
        aria-labelledby={triggerId}
        className={cn('pb-4 text-sm text-foreground-muted', className)}
        {...props}
      >
        {children}
      </div>
    );
  }
);
AccordionContent.displayName = 'AccordionContent';
