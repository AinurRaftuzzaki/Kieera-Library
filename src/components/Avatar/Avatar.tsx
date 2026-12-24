import { forwardRef, useEffect, useState, type HTMLAttributes } from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/utils/cn';

const avatarVariants = cva(
  'relative inline-flex shrink-0 items-center justify-center overflow-hidden bg-primary-100 font-semibold text-primary-800 select-none dark:bg-primary-900/60 dark:text-primary-200',
  {
    variants: {
      size: {
        xs: 'h-6 w-6 text-[10px]',
        sm: 'h-8 w-8 text-xs',
        md: 'h-10 w-10 text-sm',
        lg: 'h-12 w-12 text-base',
        xl: 'h-16 w-16 text-lg',
      },
      shape: {
        circle: 'rounded-full',
        rounded: 'rounded-lg',
      },
    },
    defaultVariants: {
      size: 'md',
      shape: 'circle',
    },
  }
);

export type AvatarSize = NonNullable<VariantProps<typeof avatarVariants>['size']>;
export type AvatarShape = NonNullable<VariantProps<typeof avatarVariants>['shape']>;
export type AvatarStatus = 'online' | 'offline' | 'busy' | 'away';

const statusColorClasses: Record<AvatarStatus, string> = {
  online: 'bg-success-500',
  offline: 'bg-neutral-400',
  busy: 'bg-danger-500',
  away: 'bg-warning-500',
};

const statusSizeClasses: Record<AvatarSize, string> = {
  xs: 'h-1.5 w-1.5',
  sm: 'h-2 w-2',
  md: 'h-2.5 w-2.5',
  lg: 'h-3 w-3',
  xl: 'h-3.5 w-3.5',
};

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return '?';
  if (parts.length === 1) return parts[0]!.slice(0, 2).toUpperCase();
  return `${parts[0]![0] ?? ''}${parts[parts.length - 1]![0] ?? ''}`.toUpperCase();
}

export interface AvatarProps
  extends HTMLAttributes<HTMLDivElement>, VariantProps<typeof avatarVariants> {
  /** Image URL for the avatar. */
  src?: string;
  /** Accessible alt text for the image. Falls back to `name`. */
  alt?: string;
  /** Full name used to generate fallback initials and accessible label. */
  name?: string;
  /** Optional presence status indicator dot. */
  status?: AvatarStatus;
}

/**
 * User/entity avatar displaying an image with automatic initials fallback and optional status dot.
 */
export const Avatar = forwardRef<HTMLDivElement, AvatarProps>(
  ({ src, alt, name, size = 'md', shape = 'circle', status, className, ...props }, ref) => {
    const [imgError, setImgError] = useState(false);

    useEffect(() => {
      setImgError(false);
    }, [src]);

    const resolvedSize: AvatarSize = size ?? 'md';
    const showImage = Boolean(src) && !imgError;
    const label = alt ?? name ?? 'Avatar';

    return (
      <div ref={ref} className={cn('relative inline-flex shrink-0', className)} {...props}>
        <div className={cn(avatarVariants({ size: resolvedSize, shape }))}>
          {showImage ? (
            <img
              src={src}
              alt={label}
              onError={() => setImgError(true)}
              className="h-full w-full object-cover"
            />
          ) : (
            <span role="img" aria-label={label}>
              {name ? getInitials(name) : '?'}
            </span>
          )}
        </div>
        {status && (
          <span
            aria-label={`Status: ${status}`}
            className={cn(
              'absolute bottom-0 right-0 rounded-full ring-2 ring-surface',
              statusColorClasses[status],
              statusSizeClasses[resolvedSize]
            )}
          />
        )}
      </div>
    );
  }
);

Avatar.displayName = 'Avatar';
