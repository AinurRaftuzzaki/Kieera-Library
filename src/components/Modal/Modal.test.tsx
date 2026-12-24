import { createRef, useState } from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { Modal } from './Modal';

describe('Modal', () => {
  it('renders dialog when open and closes on Escape key', async () => {
    const user = userEvent.setup();
    const handleClose = vi.fn();

    render(
      <Modal open onClose={handleClose} title="Confirm action" description="Are you sure?">
        <p>Modal body</p>
      </Modal>
    );

    const dialog = screen.getByRole('dialog', { name: 'Confirm action' });
    expect(dialog).toBeInTheDocument();
    expect(dialog).toHaveAttribute('aria-modal', 'true');
    expect(screen.getByText('Are you sure?')).toBeInTheDocument();

    await user.keyboard('{Escape}');
    expect(handleClose).toHaveBeenCalledTimes(1);
  });

  it('closes when clicking overlay if closeOnOverlayClick is true', async () => {
    const user = userEvent.setup();
    const handleClose = vi.fn();

    render(
      <Modal open onClose={handleClose} title="Overlay test">
        <p>Content</p>
      </Modal>
    );

    await user.click(screen.getByTestId('modal-overlay'));
    expect(handleClose).toHaveBeenCalledTimes(1);
  });

  it('does not close on overlay click when closeOnOverlayClick is false', async () => {
    const user = userEvent.setup();
    const handleClose = vi.fn();

    render(
      <Modal open onClose={handleClose} closeOnOverlayClick={false} title="Locked overlay">
        <p>Content</p>
      </Modal>
    );

    await user.click(screen.getByTestId('modal-overlay'));
    expect(handleClose).not.toHaveBeenCalled();
  });

  it('traps focus within modal and restores focus on close', async () => {
    const user = userEvent.setup();

    const ModalHarness = () => {
      const [open, setOpen] = useState(false);
      return (
        <div>
          <button type="button" onClick={() => setOpen(true)}>
            Open Modal
          </button>
          <Modal open={open} onClose={() => setOpen(false)} title="Focus Trap">
            <button type="button">First action</button>
            <button type="button">Last action</button>
          </Modal>
        </div>
      );
    };

    render(<ModalHarness />);
    const trigger = screen.getByRole('button', { name: 'Open Modal' });
    await user.click(trigger);

    const closeBtn = screen.getByRole('button', { name: 'Close modal' });
    const firstBtn = screen.getByRole('button', { name: 'First action' });
    const lastBtn = screen.getByRole('button', { name: 'Last action' });

    await waitFor(() => expect(closeBtn).toHaveFocus());

    await user.tab();
    expect(firstBtn).toHaveFocus();

    await user.tab();
    expect(lastBtn).toHaveFocus();

    // Wraps back to first focusable element
    await user.tab();
    expect(closeBtn).toHaveFocus();

    // Shift+Tab wraps to last focusable element
    await user.tab({ shift: true });
    expect(lastBtn).toHaveFocus();

    await user.keyboard('{Escape}');
    await waitFor(() => expect(trigger).toHaveFocus());
  });

  it('forwards ref to the dialog element', () => {
    const ref = createRef<HTMLDivElement>();
    render(
      <Modal ref={ref} open onClose={() => {}} title="Ref modal">
        Body
      </Modal>
    );
    expect(ref.current).toBeInstanceOf(HTMLDivElement);
    expect(ref.current).toHaveAttribute('role', 'dialog');
  });
});
