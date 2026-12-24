import {
  forwardRef,
  useEffect,
  useId,
  useImperativeHandle,
  useRef,
  type InputHTMLAttributes,
} from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/utils/cn';

const checkboxBoxVariants = cva(
  [
    'inline-flex shrink-0 items-center justify-center rounded border bg-surface text-white',
    'transition-colors duration-150',
    'peer-focus-visible:ring-2 peer-focus-visible:ring-ring peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-surface',
    'peer-disabled:cursor-not-allowed peer-disabled:opacity-50',
  ],
  {
    variants: {
      size: {
        sm: 'h-4 w-4',
        md: 'h-5 w-5',
        lg: 'h-6 w-6',
      },
      checkedOrIndeterminate: {
        true: 'border-primary-600 bg-primary-600',
        false: 'border-border-strong peer-hover:border-primary-500',
      },
      hasError: {
        true: 'border-danger-600',
        false: '',
      },
    },
    defaultVariants: {
      size: 'md',
      checkedOrIndeterminate: false,
      hasError: false,
    },
  }
);

export type CheckboxSize = NonNullable<VariantProps<typeof checkboxBoxVariants>['size']>;

export interface CheckboxProps extends Omit<
  InputHTMLAttributes<HTMLInputElement>,
  'size' | 'type'
> {
  /** Label displayed next to the checkbox. */
  label?: string;
  /** Secondary description displayed below the label. */
  description?: string;
  /** Error message displayed below the control. */
  error?: string;
  /** Visual and semantic indeterminate state (e.g. "select all" partial state). */
  indeterminate?: boolean;
  /** Size of the checkbox indicator. */
  size?: CheckboxSize;
  /** Additional classes applied to the outer container. */
  wrapperClassName?: string;
}

/**
 * Accessible checkbox control supporting `checked`, `indeterminate`, description, and error state.
 */
export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
  (
    {
      id,
      label,
      description,
      error,
      indeterminate = false,
      size = 'md',
      checked,
      defaultChecked,
      disabled,
      className,
      wrapperClassName,
      onChange,
      'aria-describedby': ariaDescribedBy,
      ...props
    },
    ref
  ) => {
    const generatedId = useId();
    const inputId = id ?? generatedId;
    const descriptionId = description ? `${inputId}-desc` : undefined;
    const errorId = error ? `${inputId}-error` : undefined;
    const mergedDescribedBy =
      [ariaDescribedBy, errorId, descriptionId].filter(Boolean).join(' ') || undefined;

    const internalRef = useRef<HTMLInputElement>(null);
    useImperativeHandle(ref, () => internalRef.current as HTMLInputElement);

    useEffect(() => {
      if (internalRef.current) {
        internalRef.current.indeterminate = indeterminate;
      }
    }, [indeterminate]);

    const iconSize = size === 'sm' ? 'h-3 w-3' : size === 'lg' ? 'h-4 w-4' : 'h-3.5 w-3.5';

    return (
      <div className={cn('flex flex-col gap-1', wrapperClassName)}>
        <label
          htmlFor={inputId}
          className={cn(
            'inline-flex select-none items-start gap-2.5',
            disabled ? 'cursor-not-allowed' : 'cursor-pointer'
          )}
        >
          <span className="relative inline-flex items-center pt-0.5">
            <input
              ref={internalRef}
              id={inputId}
              type="checkbox"
              checked={checked}
              defaultChecked={defaultChecked}
              disabled={disabled}
              aria-invalid={Boolean(error) || undefined}
              aria-describedby={mergedDescribedBy}
              onChange={onChange}
              className={cn('peer sr-only', className)}
              {...props}
            />
            <span
              aria-hidden="true"
              className={cn(
                checkboxBoxVariants({
                  size,
                  checkedOrIndeterminate: Boolean(indeterminate),
                  hasError: Boolean(error),
                }),
                !indeterminate &&
                  'peer-checked:border-primary-600 peer-checked:bg-primary-600 [&>svg.check-icon]:opacity-0 peer-checked:[&>svg.check-icon]:opacity-100'
              )}
            >
              {indeterminate ? (
                <svg className={iconSize} viewBox="0 0 16 16" fill="currentColor">
                  <path d="M3.5 7.25a.75.75 0 000 1.5h9a.75.75 0 000-1.5h-9z" />
                </svg>
              ) : (
                <svg
                  className={cn('check-icon transition-opacity duration-100', iconSize)}
                  viewBox="0 0 16 16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M3.5 8.5L6.5 11.5L12.5 4.5" />
                </svg>
              )}
            </span>
          </span>

          {(label || description) && (
            <span className="flex flex-col">
              {label && (
                <span
                  className={cn('text-sm font-medium text-foreground', disabled && 'opacity-50')}
                >
                  {label}
                </span>
              )}
              {description && (
                <span
                  id={descriptionId}
                  className={cn('text-xs text-foreground-muted', disabled && 'opacity-50')}
                >
                  {description}
                </span>
              )}
            </span>
          )}
        </label>

        {error && (
          <p
            id={errorId}
            role="alert"
            className="text-xs font-medium text-danger-600 dark:text-danger-400"
          >
            {error}
          </p>
        )}
      </div>
    );
  }
);

Checkbox.displayName = 'Checkbox';
