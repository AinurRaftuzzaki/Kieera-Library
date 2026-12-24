import { createRef } from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { Textarea } from './Textarea';

describe('Textarea', () => {
  it('renders label, helperText, and error with proper ARIA attributes', () => {
    render(
      <Textarea label="Bio" helperText="Max 160 characters." error="Bio is required" required />
    );

    const textarea = screen.getByLabelText(/Bio/);
    expect(textarea).toBeRequired();
    expect(textarea).toHaveAttribute('aria-invalid', 'true');
    expect(screen.getByRole('alert')).toHaveTextContent('Bio is required');
  });

  it('forwards ref and supports typing', async () => {
    const user = userEvent.setup();
    const ref = createRef<HTMLTextAreaElement>();
    render(<Textarea ref={ref} label="Notes" />);

    expect(ref.current).toBeInstanceOf(HTMLTextAreaElement);
    await user.type(ref.current!, 'Hello Kieera');
    expect(ref.current).toHaveValue('Hello Kieera');
  });
});
