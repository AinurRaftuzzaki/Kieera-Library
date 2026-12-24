import {
  forwardRef,
  useEffect,
  useRef,
  useState,
  type HTMLAttributes,
  type ReactNode,
} from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/utils/cn';

const toastVariants = cva(
  [
    'pointer-events-auto flex w-full max-w-sm items-start gap-3 rounded-lg border p-4 shadow-lg',
    'bg-surface-elevated text-foreground transition-all duration-200',
  ],
  {
    variants: {
      variant: {
        info: 'border-primary-200 dark:border-primary-800',
        success: 'border-success-200 dark:border-success-800',
        warning: 'border-warning-200 dark:border-warning-800',
        danger: 'border-danger-200 dark:border-danger-800',
      },
    },
    defaultVariants: {
      variant: 'info',
    },
  }
);

const iconColorMap: Record<ToastVariant, string> = {
  info: 'text-primary-600 dark:text-primary-400',
  success: 'text-success-600 dark:text-success-400',
  warning: 'text-warning-600 dark:text-warning-400',
  danger: 'text-danger-600 dark:text-danger-400',
};

export type ToastVariant = NonNullable<VariantProps<typeof toastVariants>['variant']>;

export interface ToastProps
  extends Omit<HTMLAttributes<HTMLDivElement>, 'title'>, VariantProps<typeof toastVariants> {
  /** Heading text for the notification. */
  title?: ReactNode;
  /** Descriptive body text. */
  description?: ReactNode;
  /** Auto-dismiss delay in milliseconds. Set to `0` to disable auto-dismiss. */
  duration?: number;
  /** Callback invoked when the toast is dismissed. */
  onDismiss?: () => void;
  /** Whether to show the manual close button. Defaults to true. */
  dismissible?: boolean;
}

const VariantIcon = ({ variant }: { variant: ToastVariant }) => {
  const colorClass = iconColorMap[variant];
  if (variant === 'success') {
    return (
      <svg
        className={cn('h-5 w-5 shrink-0', colorClass)}
        viewBox="0 0 20 20"
        fill="currentColor"
        aria-hidden="true"
      >
        <path
          fillRule="evenodd"
          d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z"
          clipRule="evenodd"
        />
      </svg>
    );
  }
  if (variant === 'warning') {
    return (
      <svg
        className={cn('h-5 w-5 shrink-0', colorClass)}
        viewBox="0 0 20 20"
        fill="currentColor"
        aria-hidden="true"
      >
        <path
          fillRule="evenodd"
          d="M8.485 2.495c.673-1.167 2.357-1.167 3.03 0l6.28 10.875c.673 1.167-.17 2.625-1.516 2.625H3.72c-1.347 0-2.189-1.458-1.515-2.625L8.485 2.495zM10 5a.75.75 0 01.75.75v3.5a.75.75 0 01-1.5 0v-3.5A.75.75 0 0110 5zm0 9a1 1 0 100-2 1 1 0 000 2z"
          clipRule="evenodd"
        />
      </svg>
    );
  }
  if (variant === 'danger') {
    return (
      <svg
        className={cn('h-5 w-5 shrink-0', colorClass)}
        viewBox="0 0 20 20"
        fill="currentColor"
        aria-hidden="true"
      >
        <path
          fillRule="evenodd"
          d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.28 7.22a.75.75 0 00-1.06 1.06L8.94 10l-1.72 1.72a.75.75 0 101.06 1.06L10 11.06l1.72 1.72a.75.75 0 101.06-1.06L11.06 10l1.72-1.72a.75.75 0 00-1.06-1.06L10 8.94 8.28 7.22z"
          clipRule="evenodd"
        />
      </svg>
    );
  }
  return (
    <svg
      className={cn('h-5 w-5 shrink-0', colorClass)}
      viewBox="0 0 20 20"
      fill="currentColor"
      aria-hidden="true"
    >
      <path
        fillRule="evenodd"
        d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a.75.75 0 000 1.5h.253a.25.25 0 01.244.304l-.459 2.066A1.75 1.75 0 0010.747 15H11a.75.75 0 000-1.5h-.253a.25.25 0 01-.244-.304l.459-2.066A1.75 1.75 0 009.253 9H9z"
        clipRule="evenodd"
      />
    </svg>
  );
};

/**
 * Individual toast notification item supporting variants, auto-dismiss with pause on hover,
 * and accessible live region semantics.
 */
export const Toast = forwardRef<HTMLDivElement, ToastProps>(
  (
    {
      variant = 'info',
      title,
      description,
      duration = 4000,
      onDismiss,
      dismissible = true,
      className,
      children,
      ...props
    },
    ref
  ) => {
    const [paused, setPaused] = useState(false);
    const onDismissRef = useRef(onDismiss);
    onDismissRef.current = onDismiss;

    useEffect(() => {
      if (!duration || duration <= 0 || paused) {
        return;
      }
      const timer = window.setTimeout(() => {
        onDismissRef.current?.();
      }, duration);

      return () => {
        window.clearTimeout(timer);
      };
    }, [duration, paused]);

    const resolvedVariant: ToastVariant = variant ?? 'info';

    return (
      <div
        ref={ref}
        role={resolvedVariant === 'danger' ? 'alert' : 'status'}
        aria-live={resolvedVariant === 'danger' ? 'assertive' : 'polite'}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={() => setPaused(false)}
        className={cn(toastVariants({ variant: resolvedVariant }), className)}
        {...props}
      >
        <VariantIcon variant={resolvedVariant} />
        <div className="min-w-0 flex-1 space-y-1">
          {title && <p className="text-sm font-semibold text-foreground">{title}</p>}
          {description && <p className="text-xs text-foreground-muted">{description}</p>}
          {children}
        </div>
        {dismissible && onDismiss && (
          <button
            type="button"
            onClick={onDismiss}
            aria-label="Close notification"
            className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded text-foreground-muted transition-colors hover:bg-surface-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <svg className="h-3.5 w-3.5" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
              <path d="M6.28 5.22a.75.75 0 00-1.06 1.06L8.94 10l-3.72 3.72a.75.75 0 101.06 1.06L10 11.06l3.72 3.72a.75.75 0 101.06-1.06L11.06 10l3.72-3.72a.75.75 0 00-1.06-1.06L10 8.94 6.28 5.22z" />
            </svg>
          </button>
        )}
      </div>
    );
  }
);

Toast.displayName = 'Toast';
