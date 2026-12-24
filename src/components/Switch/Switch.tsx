import { forwardRef, useId, type ChangeEvent, type InputHTMLAttributes } from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/utils/cn';

const switchTrackVariants = cva(
  [
    'relative inline-flex shrink-0 items-center rounded-full bg-neutral-300 dark:bg-neutral-600',
    'transition-colors duration-200',
    'peer-checked:bg-primary-600',
    'peer-focus-visible:ring-2 peer-focus-visible:ring-ring peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-surface',
    'peer-disabled:cursor-not-allowed peer-disabled:opacity-50',
  ],
  {
    variants: {
      size: {
        sm: 'h-5 w-9',
        md: 'h-6 w-11',
        lg: 'h-7 w-14',
      },
    },
    defaultVariants: {
      size: 'md',
    },
  }
);

const switchThumbVariants = cva(
  [
    'pointer-events-none inline-block rounded-full bg-white shadow-sm',
    'transition-transform duration-200',
  ],
  {
    variants: {
      size: {
        sm: 'h-3.5 w-3.5 translate-x-0.5 peer-checked:translate-x-[18px]',
        md: 'h-4 w-4 translate-x-1 peer-checked:translate-x-6',
        lg: 'h-5 w-5 translate-x-1 peer-checked:translate-x-8',
      },
    },
    defaultVariants: {
      size: 'md',
    },
  }
);

export type SwitchSize = NonNullable<VariantProps<typeof switchTrackVariants>['size']>;

export interface SwitchProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size' | 'type'> {
  /** Label displayed next to the switch. */
  label?: string;
  /** Secondary description displayed below the label. */
  description?: string;
  /** Error message displayed below the switch. */
  error?: string;
  /** Size of the switch track and thumb. */
  size?: SwitchSize;
  /** Convenience callback receiving the next boolean checked state. */
  onCheckedChange?: (checked: boolean) => void;
  /** Additional classes applied to the outer container. */
  wrapperClassName?: string;
}

/**
 * Accessible toggle switch built on a native checkbox with `role="switch"`.
 */
export const Switch = forwardRef<HTMLInputElement, SwitchProps>(
  (
    {
      id,
      label,
      description,
      error,
      size = 'md',
      checked,
      defaultChecked,
      disabled,
      className,
      wrapperClassName,
      onChange,
      onCheckedChange,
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

    const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
      onChange?.(event);
      onCheckedChange?.(event.target.checked);
    };

    const resolvedSize: SwitchSize = size ?? 'md';

    return (
      <div className={cn('flex flex-col gap-1', wrapperClassName)}>
        <label
          htmlFor={inputId}
          className={cn(
            'inline-flex select-none items-start gap-3',
            disabled ? 'cursor-not-allowed' : 'cursor-pointer'
          )}
        >
          <span className="relative inline-flex items-center pt-0.5">
            <input
              ref={ref}
              id={inputId}
              type="checkbox"
              role="switch"
              checked={checked}
              defaultChecked={defaultChecked}
              disabled={disabled}
              aria-checked={checked}
              aria-invalid={Boolean(error) || undefined}
              aria-describedby={mergedDescribedBy}
              onChange={handleChange}
              className={cn('peer sr-only', className)}
              {...props}
            />
            <span aria-hidden="true" className={cn(switchTrackVariants({ size: resolvedSize }))} />
            <span
              aria-hidden="true"
              className={cn('absolute left-0', switchThumbVariants({ size: resolvedSize }))}
            />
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

Switch.displayName = 'Switch';
