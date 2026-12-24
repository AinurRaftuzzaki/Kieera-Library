import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { cn } from '@/utils/cn';
import { Toast, type ToastVariant } from './Toast';

export type ToastPosition =
  'top-right' | 'top-left' | 'bottom-right' | 'bottom-left' | 'top-center' | 'bottom-center';

export interface ToastOptions {
  id?: string;
  title?: ReactNode;
  description?: ReactNode;
  variant?: ToastVariant;
  duration?: number;
  dismissible?: boolean;
}

export interface ToastItem extends ToastOptions {
  id: string;
}

export interface ToastContextValue {
  toasts: ToastItem[];
  toast: (options: ToastOptions) => string;
  dismiss: (id: string) => void;
  clearAll: () => void;
}

export interface ToastProviderProps {
  children: ReactNode;
  /** Screen position for the toast stack. Defaults to 'top-right'. */
  position?: ToastPosition;
  /** Maximum number of visible toasts in the queue. Defaults to 5. */
  maxToasts?: number;
  /** Default auto-dismiss duration in ms. Defaults to 4000. */
  defaultDuration?: number;
}

const positionClasses: Record<ToastPosition, string> = {
  'top-right': 'top-4 right-4 items-end',
  'top-left': 'top-4 left-4 items-start',
  'bottom-right': 'bottom-4 right-4 items-end',
  'bottom-left': 'bottom-4 left-4 items-start',
  'top-center': 'top-4 left-1/2 -translate-x-1/2 items-center',
  'bottom-center': 'bottom-4 left-1/2 -translate-x-1/2 items-center',
};

const ToastContext = createContext<ToastContextValue | undefined>(undefined);

/**
 * Provides a queued toast notification system and renders active toasts in a viewport overlay.
 */
export const ToastProvider = ({
  children,
  position = 'top-right',
  maxToasts = 5,
  defaultDuration = 4000,
}: ToastProviderProps) => {
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const counterRef = useRef(0);

  const dismiss = useCallback((id: string) => {
    setToasts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const clearAll = useCallback(() => {
    setToasts([]);
  }, []);

  const toast = useCallback(
    (options: ToastOptions): string => {
      counterRef.current += 1;
      const id = options.id ?? `kieera-toast-${counterRef.current}`;
      const nextToast: ToastItem = {
        ...options,
        id,
        duration: options.duration ?? defaultDuration,
      };

      setToasts((prev) => {
        const filtered = prev.filter((item) => item.id !== id);
        const updated = [...filtered, nextToast];
        return updated.slice(-maxToasts);
      });

      return id;
    },
    [defaultDuration, maxToasts]
  );

  const value = useMemo<ToastContextValue>(
    () => ({ toasts, toast, dismiss, clearAll }),
    [toasts, toast, dismiss, clearAll]
  );

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div
        aria-label="Notifications"
        className={cn(
          'pointer-events-none fixed z-50 flex w-full max-w-sm flex-col gap-2 px-4 sm:px-0',
          positionClasses[position]
        )}
      >
        {toasts.map((item) => (
          <Toast
            key={item.id}
            variant={item.variant}
            title={item.title}
            description={item.description}
            duration={item.duration}
            dismissible={item.dismissible}
            onDismiss={() => dismiss(item.id)}
          />
        ))}
      </div>
    </ToastContext.Provider>
  );
};

/**
 * Accesses the toast notification queue. Must be used inside `ToastProvider`.
 */
export function useToast(): ToastContextValue {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error('useToast must be used within a ToastProvider');
  }
  return context;
}
