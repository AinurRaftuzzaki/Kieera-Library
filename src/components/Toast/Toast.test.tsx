import { act, fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { Toast } from './Toast';
import { ToastProvider, useToast } from './ToastProvider';

const ToastTrigger = ({ duration = 4000 }: { duration?: number }) => {
  const { toast, clearAll } = useToast();
  return (
    <div>
      <button
        type="button"
        onClick={() =>
          toast({
            title: 'Saved',
            description: 'Your profile has been updated.',
            variant: 'success',
            duration,
          })
        }
      >
        Show Success
      </button>
      <button
        type="button"
        onClick={() =>
          toast({
            title: 'Error occurred',
            variant: 'danger',
            duration: 0,
          })
        }
      >
        Show Danger
      </button>
      <button type="button" onClick={clearAll}>
        Clear All
      </button>
    </div>
  );
};

describe('Toast & ToastProvider', () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it('queues toasts, respects maxToasts, and allows manual dismissal', async () => {
    const user = userEvent.setup();
    render(
      <ToastProvider maxToasts={2}>
        <ToastTrigger duration={0} />
      </ToastProvider>
    );

    await user.click(screen.getByRole('button', { name: 'Show Success' }));
    await user.click(screen.getByRole('button', { name: 'Show Danger' }));
    await user.click(screen.getByRole('button', { name: 'Show Success' }));

    // maxToasts=2 keeps the latest 2 toasts
    expect(screen.getAllByRole('button', { name: 'Close notification' })).toHaveLength(2);

    await user.click(screen.getAllByRole('button', { name: 'Close notification' })[0]!);
    expect(screen.getAllByRole('button', { name: 'Close notification' })).toHaveLength(1);

    await user.click(screen.getByRole('button', { name: 'Clear All' }));
    expect(screen.queryByRole('button', { name: 'Close notification' })).not.toBeInTheDocument();
  });

  it('auto-dismisses after duration expires', () => {
    vi.useFakeTimers();

    render(
      <ToastProvider>
        <ToastTrigger duration={3000} />
      </ToastProvider>
    );

    fireEvent.click(screen.getByRole('button', { name: 'Show Success' }));
    expect(screen.getByText('Saved')).toBeInTheDocument();

    act(() => {
      vi.advanceTimersByTime(3000);
    });

    expect(screen.queryByText('Saved')).not.toBeInTheDocument();
  });

  it('renders standalone Toast with alert role for danger variant', () => {
    render(<Toast variant="danger" title="Failed" description="Network error" />);
    expect(screen.getByRole('alert')).toHaveTextContent('Failed');
  });
});
