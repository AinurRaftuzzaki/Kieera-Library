import { createRef } from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { Radio, RadioGroup } from './Radio';

describe('Radio & RadioGroup', () => {
  it('manages selection within RadioGroup and calls onValueChange', async () => {
    const user = userEvent.setup();
    const handleValueChange = vi.fn();

    render(
      <RadioGroup label="Plan" defaultValue="free" onValueChange={handleValueChange}>
        <Radio value="free" label="Free" />
        <Radio value="pro" label="Pro" />
      </RadioGroup>
    );

    const group = screen.getByRole('radiogroup', { name: 'Plan' });
    expect(group).toBeInTheDocument();

    const freeRadio = screen.getByRole('radio', { name: 'Free' });
    const proRadio = screen.getByRole('radio', { name: 'Pro' });
    expect(freeRadio).toBeChecked();
    expect(proRadio).not.toBeChecked();

    await user.click(proRadio);
    expect(proRadio).toBeChecked();
    expect(freeRadio).not.toBeChecked();
    expect(handleValueChange).toHaveBeenCalledWith('pro');
  });

  it('forwards ref to standalone Radio input', () => {
    const ref = createRef<HTMLInputElement>();
    render(<Radio ref={ref} name="choice" value="yes" label="Yes" />);
    expect(ref.current).toBeInstanceOf(HTMLInputElement);
  });

  it('displays group error with aria-invalid', () => {
    render(
      <RadioGroup label="Shipping" error="Please choose a shipping method">
        <Radio value="standard" label="Standard" />
      </RadioGroup>
    );

    expect(screen.getByRole('radiogroup')).toHaveAttribute('aria-invalid', 'true');
    expect(screen.getByRole('alert')).toHaveTextContent('Please choose a shipping method');
  });
});
