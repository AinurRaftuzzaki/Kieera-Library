import { useId, type ReactNode } from 'react';
import { cn } from '@/utils/cn';

export interface FormFieldMeta {
  inputId: string;
  helperId?: string;
  errorId?: string;
  describedBy?: string;
  hasError: boolean;
}

/**
 * Computes accessible IDs and `aria-describedby` values for form controls.
 */
export function useFormFieldIds(
  providedId: string | undefined,
  helperText: string | undefined,
  error: string | undefined
): FormFieldMeta {
  const generatedId = useId();
  const inputId = providedId ?? generatedId;
  const hasError = Boolean(error);
  const errorId = hasError ? `${inputId}-error` : undefined;
  const helperId = helperText ? `${inputId}-helper` : undefined;

  const describedBy = [errorId, helperId].filter(Boolean).join(' ') || undefined;

  return { inputId, helperId, errorId, describedBy, hasError };
}

interface FormFieldWrapperProps {
  inputId: string;
  label?: string;
  required?: boolean;
  helperText?: string;
  helperId?: string;
  error?: string;
  errorId?: string;
  fullWidth?: boolean;
  className?: string;
  children: ReactNode;
}

/**
 * Shared accessible wrapper rendering label, control slot, error message, and helper text.
 */
export const FormFieldWrapper = ({
  inputId,
  label,
  required,
  helperText,
  helperId,
  error,
  errorId,
  fullWidth = true,
  className,
  children,
}: FormFieldWrapperProps) => {
  return (
    <div className={cn('flex flex-col gap-1.5', fullWidth ? 'w-full' : 'w-fit', className)}>
      {label && (
        <label htmlFor={inputId} className="text-sm font-medium text-foreground">
          {label}
          {required && (
            <span className="ml-1 text-danger-600 dark:text-danger-400" aria-hidden="true">
              *
            </span>
          )}
        </label>
      )}
      {children}
      {error && (
        <p
          id={errorId}
          role="alert"
          className="text-xs font-medium text-danger-600 dark:text-danger-400"
        >
          {error}
        </p>
      )}
      {helperText && (
        <p id={helperId} className="text-xs text-foreground-muted">
          {helperText}
        </p>
      )}
    </div>
  );
};
