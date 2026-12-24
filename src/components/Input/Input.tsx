import { forwardRef, type InputHTMLAttributes, type ReactNode } from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { FormFieldWrapper, useFormFieldIds } from '@/components/internal/FormField';
import { cn } from '@/utils/cn';

const inputVariants = cva(
  [
    'w-full rounded-md border bg-surface text-foreground placeholder:text-foreground-subtle',
    'transition-colors duration-150',
    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 focus-visible:ring-offset-surface',
    'disabled:cursor-not-allowed disabled:bg-surface-muted disabled:opacity-60',
  ],
  {
    variants: {
      size: {
        sm: 'h-8 px-2.5 text-xs',
        md: 'h-10 px-3 text-sm',
        lg: 'h-12 px-4 text-base',
      },
      hasError: {
        true: 'border-danger-600 focus-visible:ring-danger-500',
        false: 'border-border-strong hover:border-neutral-400 dark:hover:border-neutral-500',
      },
    },
    defaultVariants: {
      size: 'md',
      hasError: false,
    },
  }
);

export type InputSize = NonNullable<VariantProps<typeof inputVariants>['size']>;

export interface InputProps
  extends
    Omit<InputHTMLAttributes<HTMLInputElement>, 'size'>,
    Omit<VariantProps<typeof inputVariants>, 'hasError'> {
  /** Label text displayed above the input. */
  label?: string;
  /** Supplementary hint displayed below the input. */
  helperText?: string;
  /** Error message; sets `aria-invalid` and applies error styling. */
  error?: string;
  /** Optional element rendered inside the left side of the input. */
  leftAddon?: ReactNode;
  /** Optional element rendered inside the right side of the input. */
  rightAddon?: ReactNode;
  /** Expands the field container to 100% width. Defaults to true. */
  fullWidth?: boolean;
  /** Additional classes applied to the outer field wrapper. */
  wrapperClassName?: string;
}

/**
 * Accessible text input with label, helper text, error state, and optional addons.
 */
export const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      id,
      label,
      helperText,
      error,
      size = 'md',
      leftAddon,
      rightAddon,
      fullWidth = true,
      required,
      className,
      wrapperClassName,
      'aria-describedby': ariaDescribedBy,
      ...props
    },
    ref
  ) => {
    const { inputId, helperId, errorId, describedBy, hasError } = useFormFieldIds(
      id,
      helperText,
      error
    );

    const mergedDescribedBy = [ariaDescribedBy, describedBy].filter(Boolean).join(' ') || undefined;

    return (
      <FormFieldWrapper
        inputId={inputId}
        label={label}
        required={required}
        helperText={helperText}
        helperId={helperId}
        error={error}
        errorId={errorId}
        fullWidth={fullWidth}
        className={wrapperClassName}
      >
        <div className="relative flex items-center">
          {leftAddon && (
            <span
              className="pointer-events-none absolute left-3 inline-flex items-center text-foreground-subtle"
              aria-hidden="true"
            >
              {leftAddon}
            </span>
          )}
          <input
            ref={ref}
            id={inputId}
            required={required}
            aria-invalid={hasError || undefined}
            aria-describedby={mergedDescribedBy}
            className={cn(
              inputVariants({ size, hasError }),
              leftAddon && 'pl-9',
              rightAddon && 'pr-9',
              className
            )}
            {...props}
          />
          {rightAddon && (
            <span
              className="pointer-events-none absolute right-3 inline-flex items-center text-foreground-subtle"
              aria-hidden="true"
            >
              {rightAddon}
            </span>
          )}
        </div>
      </FormFieldWrapper>
    );
  }
);

Input.displayName = 'Input';
