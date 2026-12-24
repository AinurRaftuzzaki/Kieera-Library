import { createRef } from 'react';
import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Skeleton } from './Skeleton';

describe('Skeleton', () => {
  it('renders single skeleton block with aria-hidden and forwards ref', () => {
    const ref = createRef<HTMLDivElement>();
    const { container } = render(<Skeleton ref={ref} width={120} height={24} />);

    const el = container.firstElementChild;
    expect(ref.current).toBeInstanceOf(HTMLDivElement);
    expect(el).toHaveAttribute('aria-hidden', 'true');
    expect(el).toHaveStyle({ width: '120px', height: '24px' });
  });

  it('renders multiple text lines when variant="text" and lines > 1', () => {
    const { container } = render(<Skeleton variant="text" lines={3} />);
    const lines = container.firstElementChild?.children;
    expect(lines).toHaveLength(3);
  });

  it('disables animation when animate={false}', () => {
    const { container } = render(<Skeleton animate={false} />);
    expect(container.firstElementChild?.className).not.toContain('animate-pulse');
  });
});
