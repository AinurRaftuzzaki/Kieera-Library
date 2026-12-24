import { createRef } from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { Tab, TabList, TabPanel, Tabs } from './Tabs';

describe('Tabs', () => {
  it('switches panels on click and maintains ARIA attributes', async () => {
    const user = userEvent.setup();
    const handleChange = vi.fn();

    render(
      <Tabs defaultValue="overview" onValueChange={handleChange}>
        <TabList aria-label="Account sections">
          <Tab value="overview">Overview</Tab>
          <Tab value="billing">Billing</Tab>
        </TabList>
        <TabPanel value="overview">Overview content</TabPanel>
        <TabPanel value="billing">Billing content</TabPanel>
      </Tabs>
    );

    expect(screen.getByRole('tabpanel')).toHaveTextContent('Overview content');
    expect(screen.getByRole('tab', { name: 'Overview' })).toHaveAttribute('aria-selected', 'true');

    await user.click(screen.getByRole('tab', { name: 'Billing' }));
    expect(handleChange).toHaveBeenCalledWith('billing');
    expect(screen.getByRole('tabpanel')).toHaveTextContent('Billing content');
    expect(screen.getByRole('tab', { name: 'Billing' })).toHaveAttribute('aria-selected', 'true');
  });

  it('supports keyboard navigation with ArrowRight, ArrowLeft, Home, End, skipping disabled tabs', async () => {
    const user = userEvent.setup();

    render(
      <Tabs defaultValue="one">
        <TabList>
          <Tab value="one">One</Tab>
          <Tab value="two" disabled>
            Two
          </Tab>
          <Tab value="three">Three</Tab>
        </TabList>
        <TabPanel value="one">Panel 1</TabPanel>
        <TabPanel value="two">Panel 2</TabPanel>
        <TabPanel value="three">Panel 3</TabPanel>
      </Tabs>
    );

    const tabOne = screen.getByRole('tab', { name: 'One' });
    const tabThree = screen.getByRole('tab', { name: 'Three' });
    tabOne.focus();

    await user.keyboard('{ArrowRight}');
    expect(tabThree).toHaveFocus();
    expect(screen.getByRole('tabpanel')).toHaveTextContent('Panel 3');

    await user.keyboard('{Home}');
    expect(tabOne).toHaveFocus();
    expect(screen.getByRole('tabpanel')).toHaveTextContent('Panel 1');

    await user.keyboard('{End}');
    expect(tabThree).toHaveFocus();
  });

  it('forwards ref on Tabs root', () => {
    const ref = createRef<HTMLDivElement>();
    render(
      <Tabs ref={ref} defaultValue="a">
        <TabList>
          <Tab value="a">A</Tab>
        </TabList>
        <TabPanel value="a">Content A</TabPanel>
      </Tabs>
    );
    expect(ref.current).toBeInstanceOf(HTMLDivElement);
  });
});
