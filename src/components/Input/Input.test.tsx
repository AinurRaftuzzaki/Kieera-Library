import { createRef } from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { Input } from './Input';

describe('Input', () => {
  it('associates label, helperText, and error via accessible attributes', () => {
    render(
      <Input
        label="Email"
        helperText="We will never share your email."
        error="Invalid email address"
      />
    );

    const input = screen.getByLabelText('Email');
    expect(input).toHaveAttribute('aria-invalid', 'true');
    expect(input).toHaveAccessibleDescription(
      'Invalid email address We will never share your email.'
    );
    expect(screen.getByRole('alert')).toHaveTextContent('Invalid email address');
  });

  it('forwards ref to HTMLInputElement and accepts user input', async () => {
    const user = userEvent.setup();
    const ref = createRef<HTMLInputElement>();
    render(<Input ref={ref} label="Username" placeholder="Enter username" />);

    expect(ref.current).toBeInstanceOf(HTMLInputElement);
    const input = screen.getByPlaceholderText('Enter username');
    await user.type(input, 'kieera');
    expect(input).toHaveValue('kieera');
  });

  it('renders left and right addons', () => {
    render(
      <Input
        label="Search"
        leftAddon={<span data-testid="left">$</span>}
        rightAddon={<span data-testid="right">USD</span>}
      />
    );

    expect(screen.getByTestId('left')).toBeInTheDocument();
    expect(screen.getByTestId('right')).toBeInTheDocument();
  });

  it('supports disabled state', () => {
    render(<Input label="Disabled" disabled />);
    expect(screen.getByLabelText('Disabled')).toBeDisabled();
  });
});
