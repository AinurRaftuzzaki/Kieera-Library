import { forwardRef, type HTMLAttributes } from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/utils/cn';

const badgeVariants = cva(
  'inline-flex items-center gap-1.5 rounded-full font-medium whitespace-nowrap transition-colors',
  {
    variants: {
      variant: {
        neutral: '',
        primary: '',
        secondary: '',
        success: '',
        warning: '',
        danger: '',
      },
      tone: {
        soft: '',
        solid: '',
        outline: 'border bg-transparent',
      },
      size: {
        sm: 'px-2 py-0.5 text-xs',
        md: 'px-2.5 py-0.5 text-xs',
        lg: 'px-3 py-1 text-sm',
      },
    },
    compoundVariants: [
      // Soft
      {
        variant: 'neutral',
        tone: 'soft',
        className: 'bg-neutral-100 text-neutral-800 dark:bg-neutral-800 dark:text-neutral-200',
      },
      {
        variant: 'primary',
        tone: 'soft',
        className: 'bg-primary-100 text-primary-800 dark:bg-primary-900/50 dark:text-primary-200',
      },
      {
        variant: 'secondary',
        tone: 'soft',
        className:
          'bg-secondary-100 text-secondary-800 dark:bg-secondary-900/50 dark:text-secondary-200',
      },
      {
        variant: 'success',
        tone: 'soft',
        className: 'bg-success-100 text-success-800 dark:bg-success-900/50 dark:text-success-200',
      },
      {
        variant: 'warning',
        tone: 'soft',
        className: 'bg-warning-100 text-warning-800 dark:bg-warning-900/50 dark:text-warning-200',
      },
      {
        variant: 'danger',
        tone: 'soft',
        className: 'bg-danger-100 text-danger-800 dark:bg-danger-900/50 dark:text-danger-200',
      },
      // Solid
      {
        variant: 'neutral',
        tone: 'solid',
        className: 'bg-neutral-700 text-white dark:bg-neutral-200 dark:text-neutral-900',
      },
      {
        variant: 'primary',
        tone: 'solid',
        className: 'bg-primary-600 text-white',
      },
      {
        variant: 'secondary',
        tone: 'solid',
        className: 'bg-secondary-700 text-white',
      },
      {
        variant: 'success',
        tone: 'solid',
        className: 'bg-success-700 text-white',
      },
      {
        variant: 'warning',
        tone: 'solid',
        className: 'bg-warning-600 text-white',
      },
      {
        variant: 'danger',
        tone: 'solid',
        className: 'bg-danger-600 text-white',
      },
      // Outline
      {
        variant: 'neutral',
        tone: 'outline',
        className: 'border-border-strong text-foreground',
      },
      {
        variant: 'primary',
        tone: 'outline',
        className: 'border-primary-500 text-primary-700 dark:text-primary-300',
      },
      {
        variant: 'secondary',
        tone: 'outline',
        className: 'border-secondary-600 text-secondary-700 dark:text-secondary-300',
      },
      {
        variant: 'success',
        tone: 'outline',
        className: 'border-success-600 text-success-700 dark:text-success-300',
      },
      {
        variant: 'warning',
        tone: 'outline',
        className: 'border-warning-600 text-warning-700 dark:text-warning-300',
      },
      {
        variant: 'danger',
        tone: 'outline',
        className: 'border-danger-600 text-danger-700 dark:text-danger-300',
      },
    ],
    defaultVariants: {
      variant: 'neutral',
      tone: 'soft',
      size: 'md',
    },
  }
);

export type BadgeVariant = NonNullable<VariantProps<typeof badgeVariants>['variant']>;
export type BadgeTone = NonNullable<VariantProps<typeof badgeVariants>['tone']>;
export type BadgeSize = NonNullable<VariantProps<typeof badgeVariants>['size']>;

export interface BadgeProps
  extends HTMLAttributes<HTMLSpanElement>, VariantProps<typeof badgeVariants> {
  /** Renders a small leading status dot inside the badge. */
  dot?: boolean;
}

/**
 * Compact status indicator and label badge supporting color variants, tones, and sizes.
 */
export const Badge = forwardRef<HTMLSpanElement, BadgeProps>(
  (
    { variant = 'neutral', tone = 'soft', size = 'md', dot = false, className, children, ...props },
    ref
  ) => {
    return (
      <span ref={ref} className={cn(badgeVariants({ variant, tone, size }), className)} {...props}>
        {dot && <span className="h-1.5 w-1.5 rounded-full bg-current" aria-hidden="true" />}
        {children}
      </span>
    );
  }
);

Badge.displayName = 'Badge';
