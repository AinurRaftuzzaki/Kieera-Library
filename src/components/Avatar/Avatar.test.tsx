import { createRef } from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Avatar } from './Avatar';

describe('Avatar', () => {
  it('renders initials when no src is provided', () => {
    render(<Avatar name="Kieera Library" />);
    expect(screen.getByRole('img', { name: 'Kieera Library' })).toHaveTextContent('KL');
  });

  it('falls back to initials if image fails to load', () => {
    render(<Avatar src="https://invalid.example/avatar.png" name="Jane Doe" />);
    const img = screen.getByRole('img', { name: 'Jane Doe' });
    fireEvent.error(img);

    expect(screen.getByRole('img', { name: 'Jane Doe' })).toHaveTextContent('JD');
  });

  it('renders status indicator and forwards ref', () => {
    const ref = createRef<HTMLDivElement>();
    render(<Avatar ref={ref} name="Alex" status="online" />);

    expect(ref.current).toBeInstanceOf(HTMLDivElement);
    expect(screen.getByLabelText('Status: online')).toBeInTheDocument();
  });
});
