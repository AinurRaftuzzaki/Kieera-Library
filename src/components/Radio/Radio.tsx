import {
  createContext,
  forwardRef,
  useContext,
  useId,
  useState,
  type ChangeEvent,
  type InputHTMLAttributes,
  type ReactNode,
} from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/utils/cn';

const radioCircleVariants = cva(
  [
    'inline-flex shrink-0 items-center justify-center rounded-full border bg-surface',
    'transition-colors duration-150',
    'peer-focus-visible:ring-2 peer-focus-visible:ring-ring peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-surface',
    'peer-disabled:cursor-not-allowed peer-disabled:opacity-50',
    'peer-checked:border-primary-600 [&>span]:scale-0 peer-checked:[&>span]:scale-100',
  ],
  {
    variants: {
      size: {
        sm: 'h-4 w-4',
        md: 'h-5 w-5',
        lg: 'h-6 w-6',
      },
      hasError: {
        true: 'border-danger-600',
        false: 'border-border-strong peer-hover:border-primary-500',
      },
    },
    defaultVariants: {
      size: 'md',
      hasError: false,
    },
  }
);

export type RadioSize = NonNullable<VariantProps<typeof radioCircleVariants>['size']>;

interface RadioGroupContextValue {
  name?: string;
  value?: string;
  disabled?: boolean;
  size?: RadioSize;
  hasError?: boolean;
  onChange?: (value: string) => void;
}

const RadioGroupContext = createContext<RadioGroupContextValue | null>(null);

export interface RadioGroupProps {
  /** Shared `name` attribute for all Radio children. */
  name?: string;
  /** Group label rendered as a visible legend/heading. */
  label?: string;
  /** Controlled selected value. */
  value?: string;
  /** Initial selected value for uncontrolled usage. */
  defaultValue?: string;
  /** Callback fired when selection changes. */
  onValueChange?: (value: string) => void;
  /** Disables all radios in the group. */
  disabled?: boolean;
  /** Error message displayed below the group. */
  error?: string;
  /** Layout direction of radio items. */
  orientation?: 'vertical' | 'horizontal';
  /** Shared size for child radios. */
  size?: RadioSize;
  children: ReactNode;
  className?: string;
}

/**
 * Accessible group container for `Radio` options with shared state and `role="radiogroup"`.
 */
export const RadioGroup = ({
  name,
  label,
  value,
  defaultValue,
  onValueChange,
  disabled,
  error,
  orientation = 'vertical',
  size = 'md',
  children,
  className,
}: RadioGroupProps) => {
  const generatedName = useId();
  const groupLabelId = useId();
  const errorId = error ? `${generatedName}-error` : undefined;
  const [internalValue, setInternalValue] = useState<string | undefined>(defaultValue);

  const isControlled = value !== undefined;
  const activeValue = isControlled ? value : internalValue;

  const handleChange = (nextValue: string) => {
    if (!isControlled) {
      setInternalValue(nextValue);
    }
    onValueChange?.(nextValue);
  };

  return (
    <RadioGroupContext.Provider
      value={{
        name: name ?? generatedName,
        value: activeValue,
        disabled,
        size,
        hasError: Boolean(error),
        onChange: handleChange,
      }}
    >
      <div
        role="radiogroup"
        aria-labelledby={label ? groupLabelId : undefined}
        aria-describedby={errorId}
        aria-invalid={Boolean(error) || undefined}
        className={cn('flex flex-col gap-2', className)}
      >
        {label && (
          <span id={groupLabelId} className="text-sm font-medium text-foreground">
            {label}
          </span>
        )}
        <div
          className={cn(
            'flex gap-3',
            orientation === 'vertical' ? 'flex-col' : 'flex-row flex-wrap items-center'
          )}
        >
          {children}
        </div>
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
    </RadioGroupContext.Provider>
  );
};

export interface RadioProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size' | 'type'> {
  /** Label displayed next to the radio button. */
  label?: string;
  /** Secondary description displayed below the label. */
  description?: string;
  /** Error message when used standalone outside `RadioGroup`. */
  error?: string;
  /** Size of the radio indicator. */
  size?: RadioSize;
  /** Additional classes applied to the outer wrapper. */
  wrapperClassName?: string;
}

/**
 * Accessible radio button control, usable standalone or inside `RadioGroup`.
 */
export const Radio = forwardRef<HTMLInputElement, RadioProps>(
  (
    {
      id,
      name,
      value,
      checked,
      defaultChecked,
      disabled,
      label,
      description,
      error,
      size,
      className,
      wrapperClassName,
      onChange,
      'aria-describedby': ariaDescribedBy,
      ...props
    },
    ref
  ) => {
    const group = useContext(RadioGroupContext);
    const generatedId = useId();
    const inputId = id ?? generatedId;
    const descriptionId = description ? `${inputId}-desc` : undefined;
    const errorId = error ? `${inputId}-error` : undefined;
    const mergedDescribedBy =
      [ariaDescribedBy, errorId, descriptionId].filter(Boolean).join(' ') || undefined;

    const resolvedSize: RadioSize = size ?? group?.size ?? 'md';
    const resolvedDisabled = disabled ?? group?.disabled ?? false;
    const resolvedName = name ?? group?.name;
    const hasError = Boolean(error) || Boolean(group?.hasError);

    const isGroupManaged = group !== null && group.value !== undefined && value !== undefined;
    const resolvedChecked = isGroupManaged ? group.value === String(value) : checked;

    const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
      onChange?.(event);
      if (group?.onChange && value !== undefined) {
        group.onChange(String(value));
      }
    };

    const dotSize =
      resolvedSize === 'sm' ? 'h-2 w-2' : resolvedSize === 'lg' ? 'h-3 w-3' : 'h-2.5 w-2.5';

    return (
      <div className={cn('flex flex-col gap-1', wrapperClassName)}>
        <label
          htmlFor={inputId}
          className={cn(
            'inline-flex select-none items-start gap-2.5',
            resolvedDisabled ? 'cursor-not-allowed' : 'cursor-pointer'
          )}
        >
          <span className="relative inline-flex items-center pt-0.5">
            <input
              ref={ref}
              id={inputId}
              type="radio"
              name={resolvedName}
              value={value}
              checked={resolvedChecked}
              defaultChecked={isGroupManaged ? undefined : defaultChecked}
              disabled={resolvedDisabled}
              aria-describedby={mergedDescribedBy}
              onChange={handleChange}
              className={cn('peer sr-only', className)}
              {...props}
            />
            <span
              aria-hidden="true"
              className={cn(radioCircleVariants({ size: resolvedSize, hasError }))}
            >
              <span
                className={cn(
                  'rounded-full bg-primary-600 transition-transform duration-150',
                  dotSize
                )}
              />
            </span>
          </span>

          {(label || description) && (
            <span className="flex flex-col">
              {label && (
                <span
                  className={cn(
                    'text-sm font-medium text-foreground',
                    resolvedDisabled && 'opacity-50'
                  )}
                >
                  {label}
                </span>
              )}
              {description && (
                <span
                  id={descriptionId}
                  className={cn('text-xs text-foreground-muted', resolvedDisabled && 'opacity-50')}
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

Radio.displayName = 'Radio';
