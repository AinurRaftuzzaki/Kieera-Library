import { createRef } from 'react';
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Badge } from './Badge';

describe('Badge', () => {
  it('renders text content and forwards ref', () => {
    const ref = createRef<HTMLSpanElement>();
    render(
      <Badge ref={ref} variant="success">
        Active
      </Badge>
    );

    const badge = screen.getByText('Active');
    expect(badge).toBeInTheDocument();
    expect(ref.current).toBeInstanceOf(HTMLSpanElement);
  });

  it('renders optional status dot', () => {
    const { container } = render(
      <Badge variant="primary" dot>
        Beta
      </Badge>
    );
    expect(container.querySelector('[aria-hidden="true"]')).toBeInTheDocument();
  });

  it('applies tone and size variants', () => {
    render(
      <Badge variant="danger" tone="outline" size="lg">
        Critical
      </Badge>
    );
    const badge = screen.getByText('Critical');
    expect(badge.className).toContain('border-danger-600');
    expect(badge.className).toContain('text-sm');
  });
});
