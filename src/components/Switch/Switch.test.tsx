import { createRef } from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { Switch } from './Switch';

describe('Switch', () => {
  it('renders with role="switch" and toggles via click and Space key', async () => {
    const user = userEvent.setup();
    const handleCheckedChange = vi.fn();

    render(
      <Switch
        label="Dark mode"
        description="Enable dark theme across the app."
        onCheckedChange={handleCheckedChange}
      />
    );

    const switchEl = screen.getByRole('switch', { name: /Dark mode/ });
    expect(switchEl).not.toBeChecked();

    await user.click(switchEl);
    expect(switchEl).toBeChecked();
    expect(handleCheckedChange).toHaveBeenLastCalledWith(true);

    switchEl.focus();
    await user.keyboard(' ');
    expect(switchEl).not.toBeChecked();
    expect(handleCheckedChange).toHaveBeenLastCalledWith(false);
  });

  it('forwards ref and respects disabled state', () => {
    const ref = createRef<HTMLInputElement>();
    render(<Switch ref={ref} label="Locked" disabled defaultChecked />);

    expect(ref.current).toBeInstanceOf(HTMLInputElement);
    expect(ref.current).toBeDisabled();
    expect(ref.current).toBeChecked();
  });

  it('shows error state with aria-invalid', () => {
    render(<Switch label="Consent" error="Consent is required" />);
    const switchEl = screen.getByRole('switch', { name: 'Consent' });
    expect(switchEl).toHaveAttribute('aria-invalid', 'true');
    expect(screen.getByRole('alert')).toHaveTextContent('Consent is required');
  });
});
