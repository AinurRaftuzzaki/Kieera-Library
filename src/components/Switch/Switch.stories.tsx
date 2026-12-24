import type { Meta, StoryObj } from '@storybook/react';
import { Switch } from './Switch';

const meta: Meta<typeof Switch> = {
  title: 'Components/Switch',
  component: Switch,
  tags: ['autodocs'],
  argTypes: {
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
    },
    disabled: { control: 'boolean' },
  },
  args: {
    label: 'Auto-save changes',
    description: 'Automatically persist edits every 30 seconds.',
    size: 'md',
  },
};

export default meta;
type Story = StoryObj<typeof Switch>;

export const Default: Story = {};

export const Sizes: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      <Switch size="sm" label="Small switch" defaultChecked />
      <Switch size="md" label="Medium switch" defaultChecked />
      <Switch size="lg" label="Large switch" defaultChecked />
    </div>
  ),
};

export const Disabled: Story = {
  args: {
    label: 'Maintenance mode',
    defaultChecked: true,
    disabled: true,
  },
};
