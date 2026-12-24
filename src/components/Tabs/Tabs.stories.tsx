import type { Meta, StoryObj } from '@storybook/react';
import { Tab, TabList, TabPanel, Tabs } from './Tabs';

const meta: Meta<typeof Tabs> = {
  title: 'Components/Tabs',
  component: Tabs,
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['line', 'pill'],
    },
    orientation: {
      control: 'select',
      options: ['horizontal', 'vertical'],
    },
  },
  args: {
    defaultValue: 'overview',
    variant: 'line',
    orientation: 'horizontal',
  },
};

export default meta;
type Story = StoryObj<typeof Tabs>;

export const Default: Story = {
  render: (args) => (
    <Tabs {...args}>
      <TabList aria-label="Project settings">
        <Tab value="overview">Overview</Tab>
        <Tab value="tokens">Design Tokens</Tab>
        <Tab value="accessibility">Accessibility</Tab>
        <Tab value="disabled" disabled>
          Disabled
        </Tab>
      </TabList>
      <TabPanel value="overview">
        <p className="py-2 text-foreground-muted">
          Kieera Library provides accessible, themeable React 18 primitives.
        </p>
      </TabPanel>
      <TabPanel value="tokens">
        <p className="py-2 text-foreground-muted">
          All colors, spacing, shadows, and typography are powered by CSS variables.
        </p>
      </TabPanel>
      <TabPanel value="accessibility">
        <p className="py-2 text-foreground-muted">
          Full keyboard navigation with Arrow keys, Home, and End support.
        </p>
      </TabPanel>
    </Tabs>
  ),
};

export const PillVariant: Story = {
  args: {
    variant: 'pill',
  },
  render: Default.render,
};

export const Vertical: Story = {
  args: {
    orientation: 'vertical',
  },
  render: Default.render,
};
