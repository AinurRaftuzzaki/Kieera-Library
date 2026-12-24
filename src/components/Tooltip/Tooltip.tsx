import {
  cloneElement,
  forwardRef,
  isValidElement,
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type FocusEvent,
  type HTMLAttributes,
  type KeyboardEvent,
  type MouseEvent,
  type ReactElement,
  type ReactNode,
} from 'react';
import { cn } from '@/utils/cn';

export type TooltipPlacement = 'top' | 'bottom' | 'left' | 'right';

type TriggerProps = {
  'aria-describedby'?: string;
  onMouseEnter?: (event: MouseEvent<HTMLElement>) => void;
  onMouseLeave?: (event: MouseEvent<HTMLElement>) => void;
  onFocus?: (event: FocusEvent<HTMLElement>) => void;
  onBlur?: (event: FocusEvent<HTMLElement>) => void;
  onKeyDown?: (event: KeyboardEvent<HTMLElement>) => void;
};

export interface TooltipProps extends Omit<HTMLAttributes<HTMLDivElement>, 'content'> {
  /** Content displayed inside the tooltip popup. */
  content: ReactNode;
  /** Preferred placement relative to the trigger element. Defaults to 'top'. */
  placement?: TooltipPlacement;
  /** Delay in milliseconds before showing on hover. Defaults to 150. */
  delay?: number;
  /** Disables the tooltip completely. */
  disabled?: boolean;
  /** Trigger element (must accept focus/mouse handlers or will be wrapped). */
  children: ReactElement<TriggerProps>;
}

const placementClasses: Record<TooltipPlacement, string> = {
  top: 'bottom-full left-1/2 -translate-x-1/2 mb-2',
  bottom: 'top-full left-1/2 -translate-x-1/2 mt-2',
  left: 'right-full top-1/2 -translate-y-1/2 mr-2',
  right: 'left-full top-1/2 -translate-y-1/2 ml-2',
};

/**
 * Accessible tooltip displaying contextual text on hover or keyboard focus,
 * dismissible with Escape.
 */
export const Tooltip = forwardRef<HTMLDivElement, TooltipProps>(
  (
    { content, placement = 'top', delay = 150, disabled = false, className, children, ...props },
    ref
  ) => {
    const tooltipId = useId();
    const [open, setOpen] = useState(false);
    const timerRef = useRef<number | null>(null);

    const clearTimer = useCallback(() => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
        timerRef.current = null;
      }
    }, []);

    useEffect(() => () => clearTimer(), [clearTimer]);

    const showWithDelay = useCallback(() => {
      if (disabled) return;
      clearTimer();
      if (delay <= 0) {
        setOpen(true);
        return;
      }
      timerRef.current = window.setTimeout(() => {
        setOpen(true);
      }, delay);
    }, [clearTimer, delay, disabled]);

    const showImmediately = useCallback(() => {
      if (disabled) return;
      clearTimer();
      setOpen(true);
    }, [clearTimer, disabled]);

    const hide = useCallback(() => {
      clearTimer();
      setOpen(false);
    }, [clearTimer]);

    const trigger = isValidElement(children)
      ? cloneElement(children, {
          'aria-describedby': open
            ? [children.props['aria-describedby'], tooltipId].filter(Boolean).join(' ')
            : children.props['aria-describedby'],
          onMouseEnter: (event: MouseEvent<HTMLElement>) => {
            children.props.onMouseEnter?.(event);
            showWithDelay();
          },
          onMouseLeave: (event: MouseEvent<HTMLElement>) => {
            children.props.onMouseLeave?.(event);
            hide();
          },
          onFocus: (event: FocusEvent<HTMLElement>) => {
            children.props.onFocus?.(event);
            showImmediately();
          },
          onBlur: (event: FocusEvent<HTMLElement>) => {
            children.props.onBlur?.(event);
            hide();
          },
          onKeyDown: (event: KeyboardEvent<HTMLElement>) => {
            children.props.onKeyDown?.(event);
            if (event.key === 'Escape') {
              hide();
            }
          },
        })
      : children;

    return (
      <span className="relative inline-flex">
        {trigger}
        {open && !disabled && (
          <div
            ref={ref}
            id={tooltipId}
            role="tooltip"
            className={cn(
              'pointer-events-none absolute z-50 w-max max-w-xs rounded-md px-2.5 py-1.5 text-xs font-medium shadow-md',
              'bg-neutral-900 text-white dark:bg-neutral-100 dark:text-neutral-900',
              placementClasses[placement],
              className
            )}
            {...props}
          >
            {content}
          </div>
        )}
      </span>
    );
  }
);

Tooltip.displayName = 'Tooltip';
