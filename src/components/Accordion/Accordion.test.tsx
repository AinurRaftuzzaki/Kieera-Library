import { createRef } from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from './Accordion';

describe('Accordion', () => {
  it('toggles single item open and closed when collapsible', async () => {
    const user = userEvent.setup();
    render(
      <Accordion type="single" collapsible defaultValue={['a']}>
        <AccordionItem value="a">
          <AccordionTrigger>Section A</AccordionTrigger>
          <AccordionContent>Content A</AccordionContent>
        </AccordionItem>
        <AccordionItem value="b">
          <AccordionTrigger>Section B</AccordionTrigger>
          <AccordionContent>Content B</AccordionContent>
        </AccordionItem>
      </Accordion>
    );

    expect(screen.getByText('Content A')).toBeInTheDocument();
    expect(screen.queryByText('Content B')).not.toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Section B' }));
    expect(screen.queryByText('Content A')).not.toBeInTheDocument();
    expect(screen.getByText('Content B')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Section B' }));
    expect(screen.queryByText('Content B')).not.toBeInTheDocument();
  });

  it('allows multiple open items when type="multiple"', async () => {
    const user = userEvent.setup();
    render(
      <Accordion type="multiple">
        <AccordionItem value="a">
          <AccordionTrigger>First</AccordionTrigger>
          <AccordionContent>First body</AccordionContent>
        </AccordionItem>
        <AccordionItem value="b">
          <AccordionTrigger>Second</AccordionTrigger>
          <AccordionContent>Second body</AccordionContent>
        </AccordionItem>
      </Accordion>
    );

    await user.click(screen.getByRole('button', { name: 'First' }));
    await user.click(screen.getByRole('button', { name: 'Second' }));

    expect(screen.getByText('First body')).toBeInTheDocument();
    expect(screen.getByText('Second body')).toBeInTheDocument();
  });

  it('supports ArrowDown, ArrowUp, Home, and End keyboard navigation', async () => {
    const user = userEvent.setup();
    render(
      <Accordion>
        <AccordionItem value="1">
          <AccordionTrigger>One</AccordionTrigger>
          <AccordionContent>Body 1</AccordionContent>
        </AccordionItem>
        <AccordionItem value="2">
          <AccordionTrigger>Two</AccordionTrigger>
          <AccordionContent>Body 2</AccordionContent>
        </AccordionItem>
        <AccordionItem value="3">
          <AccordionTrigger>Three</AccordionTrigger>
          <AccordionContent>Body 3</AccordionContent>
        </AccordionItem>
      </Accordion>
    );

    const one = screen.getByRole('button', { name: 'One' });
    const two = screen.getByRole('button', { name: 'Two' });
    const three = screen.getByRole('button', { name: 'Three' });

    one.focus();
    await user.keyboard('{ArrowDown}');
    expect(two).toHaveFocus();

    await user.keyboard('{End}');
    expect(three).toHaveFocus();

    await user.keyboard('{Home}');
    expect(one).toHaveFocus();

    await user.keyboard('{ArrowUp}');
    expect(three).toHaveFocus();
  });

  it('forwards ref to Accordion root', () => {
    const ref = createRef<HTMLDivElement>();
    render(
      <Accordion ref={ref}>
        <AccordionItem value="a">
          <AccordionTrigger>Trigger</AccordionTrigger>
          <AccordionContent>Body</AccordionContent>
        </AccordionItem>
      </Accordion>
    );
    expect(ref.current).toBeInstanceOf(HTMLDivElement);
  });
});
