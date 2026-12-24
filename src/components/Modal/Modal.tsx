import {
  forwardRef,
  useCallback,
  useEffect,
  useId,
  useImperativeHandle,
  useRef,
  type HTMLAttributes,
  type MouseEvent,
  type ReactNode,
} from 'react';
import { createPortal } from 'react-dom';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/utils/cn';

const modalVariants = cva(
  [
    'relative w-full rounded-xl border border-border bg-surface-elevated text-foreground shadow-xl',
    'flex flex-col max-h-[calc(100vh-2rem)]',
    'focus:outline-none',
  ],
  {
    variants: {
      size: {
        sm: 'max-w-sm',
        md: 'max-w-md',
        lg: 'max-w-lg',
        xl: 'max-w-2xl',
        full: 'max-w-[calc(100vw-2rem)] h-[calc(100vh-2rem)]',
      },
    },
    defaultVariants: {
      size: 'md',
    },
  }
);

export type ModalSize = NonNullable<VariantProps<typeof modalVariants>['size']>;

export interface ModalProps
  extends Omit<HTMLAttributes<HTMLDivElement>, 'title'>, VariantProps<typeof modalVariants> {
  /** Controls whether the modal is visible. */
  open: boolean;
  /** Called when the user requests to close the modal (Esc, overlay click, or close button). */
  onClose: () => void;
  /** Optional modal heading rendered in the header. */
  title?: ReactNode;
  /** Optional description rendered below the title. */
  description?: ReactNode;
  /** Optional footer slot (e.g., action buttons). */
  footer?: ReactNode;
  /** Closes the modal when clicking the backdrop overlay. Defaults to true. */
  closeOnOverlayClick?: boolean;
  /** Closes the modal when pressing Escape. Defaults to true. */
  closeOnEsc?: boolean;
  /** Renders the top-right close button. Defaults to true. */
  showCloseButton?: boolean;
  /** Portal container element. Defaults to `document.body`. */
  container?: HTMLElement | null;
}

const FOCUSABLE_SELECTOR = [
  'a[href]',
  'button:not([disabled])',
  'textarea:not([disabled])',
  'input:not([disabled]):not([type="hidden"])',
  'select:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
].join(', ');

function getFocusableElements(container: HTMLElement): HTMLElement[] {
  return Array.from(container.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)).filter(
    (el) => !el.hasAttribute('disabled') && el.getAttribute('aria-hidden') !== 'true'
  );
}

/**
 * Accessible dialog/modal with focus trap, Escape dismissal, overlay click handling,
 * and automatic focus restoration on close.
 */
export const Modal = forwardRef<HTMLDivElement, ModalProps>(
  (
    {
      open,
      onClose,
      title,
      description,
      footer,
      size = 'md',
      closeOnOverlayClick = true,
      closeOnEsc = true,
      showCloseButton = true,
      container,
      className,
      children,
      ...props
    },
    ref
  ) => {
    const titleId = useId();
    const descriptionId = useId();
    const dialogRef = useRef<HTMLDivElement>(null);
    const previousActiveElementRef = useRef<HTMLElement | null>(null);

    useImperativeHandle(ref, () => dialogRef.current as HTMLDivElement);

    const handleKeyDown = useCallback(
      (event: KeyboardEvent) => {
        if (event.key === 'Escape' && closeOnEsc) {
          event.stopPropagation();
          onClose();
          return;
        }

        if (event.key === 'Tab' && dialogRef.current) {
          const focusable = getFocusableElements(dialogRef.current);
          if (focusable.length === 0) {
            event.preventDefault();
            dialogRef.current.focus();
            return;
          }

          const first = focusable[0]!;
          const last = focusable[focusable.length - 1]!;
          const active = document.activeElement as HTMLElement | null;

          if (event.shiftKey) {
            if (active === first || !dialogRef.current.contains(active)) {
              event.preventDefault();
              last.focus();
            }
          } else {
            if (active === last || !dialogRef.current.contains(active)) {
              event.preventDefault();
              first.focus();
            }
          }
        }
      },
      [closeOnEsc, onClose]
    );

    useEffect(() => {
      if (!open || typeof document === 'undefined') {
        return;
      }

      previousActiveElementRef.current = document.activeElement as HTMLElement | null;
      const originalOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';

      const focusTimer = window.setTimeout(() => {
        if (!dialogRef.current) return;
        const focusable = getFocusableElements(dialogRef.current);
        if (focusable.length > 0) {
          focusable[0]!.focus();
        } else {
          dialogRef.current.focus();
        }
      }, 0);

      document.addEventListener('keydown', handleKeyDown);

      return () => {
        window.clearTimeout(focusTimer);
        document.removeEventListener('keydown', handleKeyDown);
        document.body.style.overflow = originalOverflow;
        previousActiveElementRef.current?.focus();
      };
    }, [open, handleKeyDown]);

    if (!open || typeof document === 'undefined') {
      return null;
    }

    const handleOverlayClick = (event: MouseEvent<HTMLDivElement>) => {
      if (closeOnOverlayClick && event.target === event.currentTarget) {
        onClose();
      }
    };

    const modalContent = (
      <div
        role="presentation"
        className="backdrop-blur-xs fixed inset-0 z-50 flex items-center justify-center bg-neutral-900/60 p-4"
        onClick={handleOverlayClick}
        data-testid="modal-overlay"
      >
        <div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-labelledby={title ? titleId : undefined}
          aria-describedby={description ? descriptionId : undefined}
          tabIndex={-1}
          className={cn(modalVariants({ size }), className)}
          {...props}
        >
          {(title || description || showCloseButton) && (
            <div className="flex items-start justify-between gap-4 border-b border-border px-6 py-4">
              <div className="space-y-1">
                {title && (
                  <h2 id={titleId} className="text-lg font-semibold text-foreground">
                    {title}
                  </h2>
                )}
                {description && (
                  <p id={descriptionId} className="text-sm text-foreground-muted">
                    {description}
                  </p>
                )}
              </div>
              {showCloseButton && (
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close modal"
                  className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-foreground-muted transition-colors hover:bg-surface-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <svg
                    className="h-4 w-4"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M6.28 5.22a.75.75 0 00-1.06 1.06L8.94 10l-3.72 3.72a.75.75 0 101.06 1.06L10 11.06l3.72 3.72a.75.75 0 101.06-1.06L11.06 10l3.72-3.72a.75.75 0 00-1.06-1.06L10 8.94 6.28 5.22z" />
                  </svg>
                </button>
              )}
            </div>
          )}

          <div className="flex-1 overflow-y-auto px-6 py-4 text-sm text-foreground">{children}</div>

          {footer && (
            <div className="flex items-center justify-end gap-2 border-t border-border px-6 py-4">
              {footer}
            </div>
          )}
        </div>
      </div>
    );

    return createPortal(modalContent, container ?? document.body);
  }
);

Modal.displayName = 'Modal';
