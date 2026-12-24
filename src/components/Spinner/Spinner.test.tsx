import { createRef } from 'react';
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Spinner } from './Spinner';

describe('Spinner', () => {
  it('renders with role="status" and accessible label', () => {
    render(<Spinner label="Fetching users..." />);
    const spinner = screen.getByRole('status', { name: 'Fetching users...' });
    expect(spinner).toBeInTheDocument();
  });

  it('forwards ref and applies size classes', () => {
    const ref = createRef<HTMLDivElement>();
    const { container } = render(<Spinner ref={ref} size="xl" variant="secondary" />);
    expect(ref.current).toBeInstanceOf(HTMLDivElement);
    const svg = container.querySelector('svg');
    expect(svg?.getAttribute('class')).toContain('h-12');
  });
});
