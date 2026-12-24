import { forwardRef, type SelectHTMLAttributes } from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { FormFieldWrapper, useFormFieldIds } from '@/components/internal/FormField';
import { cn } from '@/utils/cn';

const selectVariants = cva(
  [
    'w-full appearance-none rounded-md border bg-surface pr-9 text-foreground',
    'transition-colors duration-150',
    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 focus-visible:ring-offset-surface',
    'disabled:cursor-not-allowed disabled:bg-surface-muted disabled:opacity-60',
  ],
  {
    variants: {
      size: {
        sm: 'h-8 pl-2.5 text-xs',
        md: 'h-10 pl-3 text-sm',
        lg: 'h-12 pl-4 text-base',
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

export type SelectSize = NonNullable<VariantProps<typeof selectVariants>['size']>;

export interface SelectOption {
  label: string;
  value: string;
  disabled?: boolean;
}

export interface SelectProps
  extends
    Omit<SelectHTMLAttributes<HTMLSelectElement>, 'size'>,
    Omit<VariantProps<typeof selectVariants>, 'hasError'> {
  /** Label text displayed above the select. */
  label?: string;
  /** Supplementary hint displayed below the select. */
  helperText?: string;
  /** Error message; sets `aria-invalid` and applies error styling. */
  error?: string;
  /** Optional list of options. Can also pass `<option>` elements as `children`. */
  options?: SelectOption[];
  /** Disabled placeholder option shown when no value is selected. */
  placeholder?: string;
  /** Expands the field container to 100% width. Defaults to true. */
  fullWidth?: boolean;
  /** Additional classes applied to the outer field wrapper. */
  wrapperClassName?: string;
}

/**
 * Accessible native select component with label, helper text, error state,
 * and support for either `options` prop or `<option>` children.
 */
export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  (
    {
      id,
      label,
      helperText,
      error,
      size = 'md',
      options,
      placeholder,
      fullWidth = true,
      required,
      className,
      wrapperClassName,
      children,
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
          <select
            ref={ref}
            id={inputId}
            required={required}
            aria-invalid={hasError || undefined}
            aria-describedby={mergedDescribedBy}
            className={cn(selectVariants({ size, hasError }), className)}
            {...props}
          >
            {placeholder && (
              <option value="" disabled hidden>
                {placeholder}
              </option>
            )}
            {options
              ? options.map((opt) => (
                  <option key={opt.value} value={opt.value} disabled={opt.disabled}>
                    {opt.label}
                  </option>
                ))
              : children}
          </select>
          <svg
            className="pointer-events-none absolute right-3 h-4 w-4 text-foreground-subtle"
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
        </div>
      </FormFieldWrapper>
    );
  }
);

Select.displayName = 'Select';
