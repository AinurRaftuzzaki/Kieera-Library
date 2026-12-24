import { createRef } from 'react';
import { act, fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { Tooltip } from './Tooltip';

describe('Tooltip', () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it('shows on focus, links aria-describedby, and hides on Escape', async () => {
    const user = userEvent.setup();
    render(
      <Tooltip content="Save your progress">
        <button type="button">Save</button>
      </Tooltip>
    );

    const button = screen.getByRole('button', { name: 'Save' });
    expect(screen.queryByRole('tooltip')).not.toBeInTheDocument();

    await user.tab();
    expect(button).toHaveFocus();
    const tooltip = screen.getByRole('tooltip');
    expect(tooltip).toHaveTextContent('Save your progress');
    expect(button).toHaveAccessibleDescription('Save your progress');

    await user.keyboard('{Escape}');
    expect(screen.queryByRole('tooltip')).not.toBeInTheDocument();
  });

  it('shows on hover after delay and hides on mouse leave', () => {
    vi.useFakeTimers();
    render(
      <Tooltip content="Hover tip" delay={200}>
        <button type="button">Hover me</button>
      </Tooltip>
    );

    const button = screen.getByRole('button', { name: 'Hover me' });
    fireEvent.mouseEnter(button);
    expect(screen.queryByRole('tooltip')).not.toBeInTheDocument();

    act(() => {
      vi.advanceTimersByTime(200);
    });
    expect(screen.getByRole('tooltip')).toHaveTextContent('Hover tip');

    fireEvent.mouseLeave(button);
    expect(screen.queryByRole('tooltip')).not.toBeInTheDocument();
  });

  it('does not show when disabled and forwards ref when visible', async () => {
    const user = userEvent.setup();
    const ref = createRef<HTMLDivElement>();

    const { rerender } = render(
      <Tooltip ref={ref} content="Hidden" disabled>
        <button type="button">Target</button>
      </Tooltip>
    );

    await user.tab();
    expect(screen.queryByRole('tooltip')).not.toBeInTheDocument();

    rerender(
      <Tooltip ref={ref} content="Visible">
        <button type="button">Target</button>
      </Tooltip>
    );

    screen.getByRole('button', { name: 'Target' }).blur();
    await user.tab();
    expect(ref.current).toBeInstanceOf(HTMLDivElement);
  });
});
