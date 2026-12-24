import { forwardRef, type TextareaHTMLAttributes } from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { FormFieldWrapper, useFormFieldIds } from '@/components/internal/FormField';
import { cn } from '@/utils/cn';

const textareaVariants = cva(
  [
    'w-full rounded-md border bg-surface text-foreground placeholder:text-foreground-subtle',
    'transition-colors duration-150',
    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 focus-visible:ring-offset-surface',
    'disabled:cursor-not-allowed disabled:bg-surface-muted disabled:opacity-60',
  ],
  {
    variants: {
      size: {
        sm: 'min-h-[76px] px-2.5 py-1.5 text-xs',
        md: 'min-h-[96px] px-3 py-2 text-sm',
        lg: 'min-h-[120px] px-4 py-2.5 text-base',
      },
      resize: {
        none: 'resize-none',
        vertical: 'resize-y',
        horizontal: 'resize-x',
        both: 'resize',
      },
      hasError: {
        true: 'border-danger-600 focus-visible:ring-danger-500',
        false: 'border-border-strong hover:border-neutral-400 dark:hover:border-neutral-500',
      },
    },
    defaultVariants: {
      size: 'md',
      resize: 'vertical',
      hasError: false,
    },
  }
);

export type TextareaSize = NonNullable<VariantProps<typeof textareaVariants>['size']>;
export type TextareaResize = NonNullable<VariantProps<typeof textareaVariants>['resize']>;

export interface TextareaProps
  extends
    TextareaHTMLAttributes<HTMLTextAreaElement>,
    Omit<VariantProps<typeof textareaVariants>, 'hasError'> {
  /** Label text displayed above the textarea. */
  label?: string;
  /** Supplementary hint displayed below the textarea. */
  helperText?: string;
  /** Error message; sets `aria-invalid` and applies error styling. */
  error?: string;
  /** Expands the field container to 100% width. Defaults to true. */
  fullWidth?: boolean;
  /** Additional classes applied to the outer field wrapper. */
  wrapperClassName?: string;
}

/**
 * Accessible multi-line text input with label, helper text, and error state.
 */
export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  (
    {
      id,
      label,
      helperText,
      error,
      size = 'md',
      resize = 'vertical',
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
        <textarea
          ref={ref}
          id={inputId}
          required={required}
          aria-invalid={hasError || undefined}
          aria-describedby={mergedDescribedBy}
          className={cn(textareaVariants({ size, resize, hasError }), className)}
          {...props}
        />
      </FormFieldWrapper>
    );
  }
);

Textarea.displayName = 'Textarea';
