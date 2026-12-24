import { forwardRef, type HTMLAttributes } from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/utils/cn';

const skeletonVariants = cva('bg-neutral-200 dark:bg-neutral-700', {
  variants: {
    variant: {
      text: 'h-4 w-full rounded-sm',
      circular: 'rounded-full',
      rectangular: 'rounded-none',
      rounded: 'rounded-md',
    },
    animate: {
      true: 'animate-pulse',
      false: '',
    },
  },
  defaultVariants: {
    variant: 'rounded',
    animate: true,
  },
});

export type SkeletonVariant = NonNullable<VariantProps<typeof skeletonVariants>['variant']>;

export interface SkeletonProps
  extends HTMLAttributes<HTMLDivElement>, VariantProps<typeof skeletonVariants> {
  /** Explicit width (CSS string or pixel number). */
  width?: string | number;
  /** Explicit height (CSS string or pixel number). */
  height?: string | number;
  /** Number of stacked text lines when `variant="text"`. Defaults to 1. */
  lines?: number;
}

/**
 * Placeholder loading skeleton supporting text lines, circles, and blocks.
 */
export const Skeleton = forwardRef<HTMLDivElement, SkeletonProps>(
  (
    { variant = 'rounded', animate = true, width, height, lines = 1, style, className, ...props },
    ref
  ) => {
    const resolvedStyle = {
      width: typeof width === 'number' ? `${width}px` : width,
      height: typeof height === 'number' ? `${height}px` : height,
      ...style,
    };

    if (variant === 'text' && lines > 1) {
      return (
        <div
          ref={ref}
          aria-hidden="true"
          className={cn('flex flex-col gap-2', className)}
          {...props}
        >
          {Array.from({ length: lines }).map((_, idx) => (
            <div
              key={idx}
              style={{
                ...resolvedStyle,
                width: idx === lines - 1 && !width ? '75%' : resolvedStyle.width,
              }}
              className={cn(skeletonVariants({ variant: 'text', animate }))}
            />
          ))}
        </div>
      );
    }

    return (
      <div
        ref={ref}
        aria-hidden="true"
        style={resolvedStyle}
        className={cn(skeletonVariants({ variant, animate }), className)}
        {...props}
      />
    );
  }
);

Skeleton.displayName = 'Skeleton';
